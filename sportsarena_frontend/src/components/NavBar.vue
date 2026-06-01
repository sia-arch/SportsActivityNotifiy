<template>
  <div>
    <!-- Navbar -->
    <nav class="navbar-main navbar navbar-expand-lg">
      <a class="navbar-brand p-3 d-block font-weight-bold" href="#">
        <h2 class="text-center text-light d-block">Sports Central</h2>
      </a>
    </nav>
    <div class="navbar-main2 text-white justify-items-center">
      <div class="filler mx-auto">
        <div class="row">
          <div class="col">
            <router-link to="/" class="text-center">
              <h5>Home</h5>
            </router-link>
          </div>
          <div class="col">
            <router-link to="/news" class="text-center">
              <h5>News</h5>
            </router-link>
          </div>
          <div class="col">
            <router-link to="/live-scores" class="text-center">
              <h5>Live Scores</h5>
            </router-link>
          </div>
          <div class="col">
            <router-link to="/teams" class="text-center">
              <h5>Teams</h5>
            </router-link>
          </div>
          <div class="col">
            <router-link to="/contact" class="text-center">
              <h5>Contact</h5>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import 'bootstrap/dist/css/bootstrap.min.css'
export default {
  name: 'Navbar'
}
</script>

<style scoped>
.filler{
  width: 50%;
}
a {
  width: 100%;
}
.navbar-main {
  width: 100%;
  background: linear-gradient(to right, #2babde, #1bf3c0);
}
.navbar-main2 {
  padding: 5px;
  background: linear-gradient(to bottom, #858585, #3d3d3d);
}
a {
  text-decoration: none;
  color: white;
  font-weight: bold;
}
a:hover {
  text-decoration: none;
  color: rgb(220, 82, 48);
  font-weight: bold;
}
</style>
