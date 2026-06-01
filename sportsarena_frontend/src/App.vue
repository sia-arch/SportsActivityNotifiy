<script setup>
import { ref, onMounted } from 'vue';
import axiosInstance from './axios'; // Custom Axios instance
import 'bootstrap/dist/css/bootstrap.min.css'
import NavBar from './components/NavBar.vue';

// Define a reactive variable to hold sports data
const sports = ref([]);

// Fetch sports data from the backend when the component is mounted
onMounted(async () => {
  try {
    const response = await axiosInstance.get(''); // Use the correct API URL
    sports.value = response.data.sports;
    console.log(response);
  } catch (error) {
    console.error('Error fetching sports data:', error);
  }
});
</script>

<template>
  <div id="app">
    <!-- Navbar Component -->
    <NavBar class="navbar-vue pt-5" />

    <!-- Main Content -->
    <div class="mymain w-100">
      <!-- Display sports data or any content based on your requirements -->
      <router-view />
    </div>
  </div>
</template>

<style scoped>
.mymain, html, body{
  height: 100vh !important;
}
.navbar-vue {
  background-color: rgb(255, 106, 0);
}

.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
