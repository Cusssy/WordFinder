import 'dotenv/config';
import express from 'express';
import cors from 'cors';


import { search, getStreamers, VectorSearch} from './services/database.js';
import { obtenerEstadisticas } from './services/statsService.js';
import { obtenerChangelogs } from './services/changelogs.js'

const app = express()
const port = 3000

app.use(cors({
    origin: process.env.CORS_ORIGINS.split(",")
}));
app.use(express.json())


app.listen(port, '0.0.0.0',() => {
    console.log(`Example app listening on port ${port}`)
})

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/search/:query', async (req, res) => {
    const results = await search(req.params.query, req.headers.streamer, req.headers.date_gte, req.headers.date_lte)
    res.send(results)
})

app.get('/streamers', async (req, res) => {
    const results = await getStreamers()
    res.send(results)
})

app.get('/stats', async (req, res) => {
    try {
        const results = await obtenerEstadisticas();
        res.json(results); 
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Error al obtener estadísticas' });
    }
})


app.get('/changelogs', async (req, res) =>{
    try {
        const results = await obtenerChangelogs();
        res.json(results); 
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Error al obtener los changelogs' });
    }
})

// busuqedas por vectores
app.get('/vectorsearch/:query', async (req, res) => {
    const results = await VectorSearch(req.params.query)
    res.send(results)
})