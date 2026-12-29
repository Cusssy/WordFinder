<script setup>
import { urls } from '@/urls.js'
import searchBar from '../components/searchBar.vue'
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div id="app">
    <h1>🔎 Wordfinder</h1>
    <searchBar />
    <div class="action-links">
      <router-link to="/changelogs" class="button changelog-button">
        <span class="icon">📋</span>
        ChangeLogs
      </router-link>
      <router-link to="/stats" class="button changelog-button">
        <span class="icon">📊</span>
        Estadísticas
      </router-link>
    </div>
  </div>
  <footer class="footer">
    <p>By <a style="color: black; text-decoration: none; font-weight: 700;" :href="urls.author">Cusssy</a></p>
  </footer>
</template>

<style scoped>
#app{
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100vh;
  font-family: Arial, sans-serif;
  background-color: #f9f9f9;
}
.action-links {
  margin-top: 20px;
  display: flex;
  gap: 15px;
}

.button {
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

.changelog-button {
  background-color: #6366f1;
  color: white;
  border: none;
}

.changelog-button:hover {
  background-color: #4f46e5;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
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
*{
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}
</style>
