import { connectToDB, getCollections, getVectorColection } from './dbmanager.js';
import { getEmbedding } from './embeding.js';

import { performance } from "node:perf_hooks";
import { logger } from "./logger.js";



//Cliente de conexión a la base de datos
const db = await connectToDB();
const { DBStreamers, transcriptions, changelogs } = getCollections(db);
let vectorClient = await getVectorColection();

// const { vectorTranscriptions } = getVectorColection();

export async function search(query, streamer, dateGTE, dateLTE) {
    const list = [];

    // Validar y sanitizar entradas
    if (typeof query !== 'string' || query.trim() === '') {
        return list; // O lanza un error según tu lógica
    }
    const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const safeQuery = escapeRegExp(query);
    const safeStreamer = typeof streamer === 'string' ? streamer : 'non-filter';

    let results;
    try {
        if (safeStreamer === "non-filter") {
            if(dateGTE != null && dateLTE != null){
                results = await transcriptions.find({'transcription': {'$regex': safeQuery}, date: { $gte: `${dateGTE}T00:00:00Z`, $lte: `${dateLTE}T23:59:59Z` }}).limit(1000);
            }else{
                results = await transcriptions.find({'transcription': {'$regex': safeQuery}}).limit(1000);
            }
        } else {
            if(dateGTE != null && dateLTE != null){
                results = await transcriptions.find({'streamer': safeStreamer, 'transcription': {'$regex': safeQuery}, date: { $gte: `${dateGTE}T00:00:00Z`, $lte: `${dateLTE}T23:59:59Z` }}).limit(1000);
            }else{
                results = await transcriptions.find({'streamer': safeStreamer, 'transcription': {'$regex': safeQuery}}).limit(1000);
            }
        }
        for await (const doc of results) {
            list.push(doc);
        }
        return list.reverse();
    } catch (error) {
        console.error("Error: ", error);
        return list.reverse(); // O maneja el error como prefieras
    }
}

export async function getStreamers() {
    const list = []
    const results = await DBStreamers.distinct( "_id" )                             // Consulta con el querry
    for await (const doc of results) {
        list.push(doc)                                                                  // Agrega los resultados a la lista
    }        
    return results
}

export function getChangelogs() {
    return changelogs.find().toArray();
}

export async function GetStreamerInfo(streamer) {
    const clips = await DBStreamers.findOne({ '_id': streamer });
    return clips;
}


export async function VectorSearch(query) {
    const start = performance.now();

    // Generación del embedding
    const embeddingStart = performance.now();
    const vectors = await getEmbedding(query);
    const embeddingMs = performance.now() - embeddingStart;

    // Consulta a Qdrant
    const qdrantStart = performance.now();

    const result = await vectorClient.query("transcriptions", {
        prefetch: [
            {
                query: vectors,
                score_threshold: 0.7,
                limit: 25
            },
            {
                query: { text: query },
                using: "texto",
                limit: 25
            }
        ],
        query: {
            fusion: "rrf"
        },
        limit: 100,
        with_payload: true
    });

    const qdrantMs = performance.now() - qdrantStart;
    const totalMs = performance.now() - start;

    logger.info({
        event: "search.completed",
        search_type: "hybrid",
        embedding_ms: Math.round(embeddingMs),
        qdrant_ms: Math.round(qdrantMs),
        duration_ms: Math.round(totalMs),
        results: result.points.length
    });

    return result;
}
