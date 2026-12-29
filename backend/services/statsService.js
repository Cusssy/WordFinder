import {getStreamers, GetStreamerInfo} from './database.js';


export async function obtenerEstadisticas() {
    let streamers = await getStreamers();
    let statsPromises = streamers.map(async (streamer) => {
        let info = await GetStreamerInfo(streamer);
        return info;
    });
    let stats = await Promise.all(statsPromises);
    return stats;
}
