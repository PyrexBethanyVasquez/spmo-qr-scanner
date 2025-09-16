<template>
  <div id="app">
    <!-- Mobile Nav Menu -->
   

    <!-- Page placeholder for HeroPage or LoginPage -->
    <router-view />
    <BottomNavBar v-if="$route.meta.showBottomNav" />

  </div>
</template>


<script setup>

import { addIcons } from "ionicons";
import { menuOutline, closeOutline } from "ionicons/icons";
import BottomNavBar from "./components/NavPageView.vue";

addIcons({
  "menu-outline": menuOutline,
  "close-outline": closeOutline, // optional, if you want close icon too
});


</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}

/* Floating Menu Button */
.menu-btn {
  position: fixed;
  top: 1rem;
  right: 1rem;
  background: #333;
  color: #fff;
  font-size: 1.5rem;
  border: none;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  cursor: pointer;
  z-index: 1001;
}
</style>
