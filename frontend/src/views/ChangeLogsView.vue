<script setup>
import { urls } from '@/urls.js'
import { RouterLink, RouterView, useRouter, useRoute } from 'vue-router'

import { ref, onMounted } from 'vue'

const changelogs = ref([])
const display = ref('block')
const router = useRouter()


async function fetchChangeLogs() {
    try {
        const response = await fetch(urls.changelogs)
        changelogs.value = await response.json()
    } catch (error) {
        console.error('Error fetching changelogs:', error)
    }
}

onMounted(() => {
    fetchChangeLogs()
})

</script>

<template>
    <div class="changelogs-container">
        <button @click="router.push('/')" class="back-button">← Volver</button>
        <h1>ChangeLogs</h1>
        <div class="result" v-for="i in changelogs">
            <h3>ChangeLog dia {{ i.date }}</h3>
            <p>{{ i.data }}</p>
        </div>
    </div>
    <footer class="footer">
        <p>By <a style="color: black; text-decoration: none; font-weight: 700;" :href="urls.author">Cusssy</a></p>
    </footer>
</template>


<style scoped>
.result{
    display: v-bind(display);
}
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
.changelogs-container {
    padding: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
}
*{
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}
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
</style>