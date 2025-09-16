<template>
  <nav class="bottom-nav">
    <a href="#home" class="nav-item">
      <ion-icon name="home-outline"></ion-icon>
      <span>Home</span>
    </a>

    <a href="#about" class="nav-item">
      <ion-icon name="information-circle-outline"></ion-icon>
      <span>About</span>
    </a>

    <!-- Center scanner button -->
    <a href="#scan" class="nav-item center-btn">
      <ion-icon name="scan-circle-outline"></ion-icon>
      <span>Scan</span>
    </a>

    <a href="#services" class="nav-item">
      <ion-icon name="construct-outline"></ion-icon>
      <span>Services</span>
    </a>

    <a href="#contact" class="nav-item">
      <ion-icon name="call-outline"></ion-icon>
      <span>Contact</span>
    </a>
  </nav>
</template>

<script setup>
import { addIcons } from "ionicons";
import {
  homeOutline,
  informationCircleOutline,
  constructOutline,
  callOutline,
  qrCodeOutline
} from "ionicons/icons";

addIcons({
  "home-outline": homeOutline,
  "information-circle-outline": informationCircleOutline,
  "construct-outline": constructOutline,
  "call-outline": callOutline,
  "scan-circle-outline": qrCodeOutline
});
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: space-around;
  background: #1b1f3a;
  padding: 0.5rem 0;
  z-index: 1000;
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.2);
  align-items: center;
}

/* Navbar items */
.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: white;
  text-decoration: none;
  font-size: 0.75rem;
  transition: color 0.2s ease;
}

.nav-item ion-icon {
  font-size: 1.5rem;
  margin-bottom: 2px;
}

.nav-item:hover {
  color: #007f5f;
}

/* Center button styling */
.center-btn {
  position: relative;
  top: -15px; /* lifts it above the navbar */
  background: #ffcc00;
  color: #1b1f3a;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.8rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  transition: transform 0.2s ease;
}

.center-btn span {
  display: none; /* hide the label for center button */
}

.center-btn:hover {
  transform: translateY(-3px);
}
</style>
