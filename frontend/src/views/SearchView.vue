<script setup>
import { urls } from '@/urls.js'
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const router = useRouter()
const result = ref([])
const display = ref('block')
let length = ref(-1)

import loadingSpinner from '../components/LoadingComponent.vue'

async function performSearch() {
    const query = route.query.q
    const streamer = route.query.streamer
    const date_gte = route.query.date_gte  
    const date_lte = route.query.date_lte 
    
    if (!query) {
        router.push('/')
        return
    }

    try {
        const config = {
            headers: {"streamer": streamer , "date_gte": date_gte.split('T')[0], "date_lte": date_lte.split('T')[0]},
        }
        
        const response = await axios.get(urls.search(query), config)
        result.value = response.data.points
        length.value = result.value.length
    } catch (error) {
        console.log(error)
        result.value = []
    }
}

onMounted(() => {
    performSearch()
})

function highlightSearchTerm(text, searchTerm) {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<strong>$1</strong>');
}


</script>


<template>
    <div class="search-container">
        <button @click="router.push('/')" class="back-button">← Volver</button>
        <h2>Resultados para: "{{ route.query.q }}"</h2>
        <div v-if="length === -1">
            <loading-spinner />
            <!-- <p></p> -->
        </div>
        <div v-else-if="length > 0">
            <p v-if="length === 1000"> Se han encontrado <strong>+{{ length }}</strong> clips</p>
            <p v-else> Se han encontrado <strong>{{ length }}</strong> clips</p>
            <div class="result" v-for="i in result" :key="i._id">
                <h3>{{ i.payload.streamer }}</h3>
                <p v-html="highlightSearchTerm(i.payload.texto, route.query.q)"></p>
                <a class="clip-btn" :href="urls.clip(i.payload.streamer, i.payload.twitch_id)">Watch Clip</a>
                <div style="display: flex; justify-content: space-between; width: 100%; font-size: 10px; margin-top: 10px;">
                    <span>id: {{ i.id }}</span>
                    <span>similitud: {{ (i.score*100).toFixed(1) }}%</span>
                    <span>{{ i.payload.date }}</span>
                    
                </div>
            </div>
        </div>
        <div v-else>
            <p>No se han encontrado clips que coincidan con la búsqueda.</p>
        </div>
    </div>
</template>




<style scoped>
.clip-btn{
    background-color: #3498db;
    color: white;
    padding: 10px;
    border-radius: 5px;
    text-decoration: none;
    margin-top: 10px;
    display: inline-block;
    width: 95%;
    text-align: center;
    transition: background-color 0.3s;
}
.clip-btn:hover{
    background-color: #2980b9;
}
.search-container, .search-container > div{
    padding: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.back-button {
    align-self: flex-start;
    margin-bottom: 20px;
    background-color: #f1f1f1;
    border: none;
    padding: 8px 16px;
    cursor: pointer;
    transition: 500ms;
}

.back-button:hover {
    background-color: #313131;
    color: #bdbdbd;
}
.result{
    margin-top: 20px;
    border: 1px solid #ccc;
    padding: 10px;
    border-radius: 5px;
    width: 50vh;
    display: v-bind(display);
}
*{
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}
.result strong {
    font-weight: bold;
    background-color: #ffeb3b;
    padding: 0 2px;
}
</style>
