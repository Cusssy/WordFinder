<script setup>
import { urls } from '@/urls.js'
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const stats = ref([])


async function GetStats() {
    const response = await axios.get(urls.stats)
    
    return response.data
}

onMounted(async () => {
    stats.value = await GetStats()
})

</script>

<template>
    <div class="cards-container">
        <button @click="router.push('/')" class="back-button">← Volver</button>
        <h1>Estadisticas de WordFinder</h1>
        <div class="stats-cards">            
            <div class="stats" v-for="i in stats">
                <div class="arriba">
                    <div class="left">
                        <h3>{{ i._id }}</h3>
                        <p style="font-size: 10px; margin-top: -1px;">id:  {{ i.twitch_id }}</p>
                    </div>
                    <div class="right">
                        <img :src=i.pfp alt="">
                    </div>
                </div>
                <hr>
                <div class="abajo">
                    <p>Clips Totales: {{ i.totalClips }}</p>
                    <p>Clips Transcritos: {{ i.transcribed }}</p>
                    <p>Trabajo: {{ ((i.transcribed / i.totalClips) * 100).toFixed(1) }}%</p>
                </div>
            </div>
        </div>
    </div>
    <footer class="footer">
        <p>By <a style="color: black; text-decoration: none; font-weight: 700;" :href="urls.author">Cusssy</a></p>
    </footer>
</template>

<style scoped>
.footer{
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    background-color: #f9f9f9;
    text-align: center;
    padding: 10px;
    border-top: 1px solid #ccc;
}
.cards-container {
    padding: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
}
.stats-cards {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 20px;
}

.stats {
    margin-top: 20px;
    border: 1px solid #ccc;
    width: 300px;
    background-color: #f9f9f9;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    transition: transform 0.2s, box-shadow 0.2s;
}
.arriba, .abajo{
    padding-left: 10px;
}

.arriba{
    padding-top: 10px;
    display: flex;
    justify-content: space-between
}
.left{
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.right{
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 10px;
}

.abajo{
    padding-bottom: 10px;
}
.stats hr {
    width: 100%;
    border: 0;
    border-top: 1px solid #ccc;
    margin: 10px 0;
}

.stats:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

.stats h3 {
    margin: 0;
    font-size: 1.5em;
    color: #333;
}

.stats p {
    margin: 5px 0;
    color: #666;
}
*{
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}
h1{
    text-align: center;
}
</style>