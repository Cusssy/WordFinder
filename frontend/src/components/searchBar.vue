<script setup>
import { urls } from '@/urls.js'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import Datepicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css';

const router = useRouter()
const query = ref('')
const errorMessage = ref('')
const streamers = ref([])
const streamer = ref('non-filter') 
const dates = ref();


async function search() {
    if(query.value === '' || query.value === ' ') {
        errorMessage.value = "Please enter a word"
        return null
    }
    errorMessage.value = ""
    if(dates.value == null) {
        dates.value = [new Date('1970-01-01'), new Date()]
    }
    router.push({
        path: '/search',
        query: { 
            q: query.value,
            streamer: streamer.value,
            date_gte: dates.value[0].toISOString(),
            date_lte: dates.value[1].toISOString()
        }
    })
}

const streamersUnavailable = ref(false)

onMounted(async () => {
    try {
        const { data } = await axios.get(urls.stats)
        streamers.value = data.filter(item => item && item._id &&
            item.totalClips > 0 && Math.round(item.transcribed / item.totalClips * 100) > 25)
    } catch (error) {
        streamersUnavailable.value = true
        console.warn('No se pudo cargar el filtro de streamers', error.message)
    }
})
</script>

<template>
    
    <div>
        <form class="form" @submit.prevent="search">
            <div class="div-form">
                <select class="select" name="Streamer" v-model="streamer" :disabled="streamersUnavailable">
                    <option value="non-filter">Sin filtro</option>
                    <option v-for="item in streamers" :key="item._id" :value="item._id">{{ item._id }}</option>
                </select>
                <input type="text" placeholder="Search for a word" v-model="query"/>
                <button type="submit">Search</button>
                <Datepicker v-model="dates" range :enable-time-picker="false" />
            </div>
            <p v-if="streamersUnavailable" role="status">No se pudo cargar la lista de streamers. Puedes buscar sin filtro.</p>
            <p style="color: red">{{ errorMessage }}</p>
        </form>
    </div>
</template>

<style scoped>
.result{
    margin-top: 20px;
    border: 1px solid #ccc;
    padding: 10px;
    border-radius: 5px;
    width: 50vh;
    display: v-bind(display);
}
@media screen and (max-width: 400px) {
    .result{
        width: 90vw;
    }
}
body{
    background-color: #f9f9f9;
}
.form{
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}
input{
    background-color: #f1f1f1;
    border: none;
    color: #000;
    padding: 8px 16px;
    text-decoration: none;
    display: inline-block;
    font-size: 14px;
    margin: 4px 2px;
    cursor: pointer;
    transition: 500ms;
}
.div-form{
    display: flex;
    gap: 10px;
}
.form input:focus {
    outline: none;
    box-shadow: 0 0 6px rgba(52,152,219,0.5);
}

body {
    background-color: #f9f9f9;
}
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

.form button{
    background-color: #f1f1f1;
    border: none;
    color: #000;
    padding: 8px 16px;
    text-align: center;
    text-decoration: none;
    display: inline-block;
    font-size: 14px;
    margin: 4px 2px;
    cursor: pointer;
    transition: 500ms;
}

.form button:hover {
    background-color: #313131;
    border: none;
    color: #bdbdbd;
    padding: 8px 16px;
    text-align: center;
    text-decoration: none;
    display: inline-block;
    font-size: 14px;
    margin: 4px 2px;
    cursor: pointer;
}
.select{
    background-color: #f1f1f1;
    border: none;
    color: #000;
    padding: 8px 16px;
    text-decoration: none;
    display: inline-block;
    font-size: 14px;
    margin: 4px 2px;
    cursor: pointer;
    transition: 500ms;
}
</style>