<template>
  <div class="hero">
    <!-- Header -->
    <header class="hero-header">
      <h1 class="title">Ease See Scan</h1>
      <p class="subtitle">Supply and Property Management Office</p>
    </header>

    <!-- Main Content -->
    <main class="hero-main">
      <div class="icon-wrapper">
        <ion-icon name="scan-circle-outline" class="hero-main-icon"></ion-icon>
        <img src="/src/image/CSU-QRCODE.png" alt="QR Code Icon" class="icon-image" />
      </div>

      <button class="hero-btn" @click="getStarted">
        Get Started
        <ion-icon name="arrow-forward-circle" class="btn-icon"></ion-icon>
        
    </button>
    </main>

    <!-- Features Section -->
    <section class="features">
      <div class="feature-card">
        <ion-icon name="qr-code-outline" class="feature-icon"></ion-icon>
        <h3>Scan Item</h3>
        <p>
            Efficiently scan and track items with SPMO intuitive QR code mobile application.
        </p>
      </div>
      <div class="feature-card">
        <ion-icon name="scan-circle-outline" class="feature-icon"></ion-icon>
        <h3>Secure Sync</h3>
        <p>Seamlessly sync records with Supabase while ensuring enterprise-grade security.</p>
      </div>
      <div class="feature-card">
        <ion-icon name="arrow-forward-circle" class="feature-icon"></ion-icon>
        <h3>Easy Integration</h3>
        <p>
            Realtime updates and integration with our SPMO web system for streamlined operations.
        </p>
      </div>
    </section>

    <!-- Footer -->
    <footer class="hero-footer">
      <p>© 2025 <strong>SPMO ESS</strong>.</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { addIcons } from "ionicons";
import {
  qrCodeOutline,
  scanCircleOutline,
  arrowForwardCircle,
} from "ionicons/icons";
import { useRouter } from "vue-router";

addIcons({
  "qr-code-outline": qrCodeOutline,
  "scan-circle-outline": scanCircleOutline,
  "arrow-forward-circle": arrowForwardCircle,
});


const router = useRouter();

const getStarted = () => {
  router.push("/login");
};

</script>

<style scoped>
/* ===== HERO SECTION ===== */
.hero {
  display: flex;
  flex-direction: column;
  min-height: 100vh;   
  background: linear-gradient(135deg, #1b1f3a, #035b01);
  color: white;
  font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  overflow-x: hidden;
  height: 100vh;
  overflow-y: auto;
}


/* Header */
.hero-header {
  margin-top: 3rem;
  text-align: center;
}
.title {
  font-size: 3rem;
  font-weight: 800;
  margin: 0;
}
.subtitle {
  font-size: 1rem;
  opacity: 0.9;
  margin-top: 0.5rem;
}

/* Main */
.hero-main {
  flex: 1; 
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 2rem 1rem;
}

.icon-wrapper {
  position: relative;
  display: inline-block;
  margin-bottom: 2rem;
}
.hero-main-icon {
  font-size: 11rem;
  color: rgba(255, 255, 255, 0.2);
}
.icon-image {
  position: absolute;
  top: 49%;
  left: 50%;
  width: 4rem;
  height: 4rem;        /* make it square */
  border-radius: 10%;  /* makes it round */
  object-fit: cover;   /* ensures it fits nicely inside the circle */
  transform: translate(-50%, -50%);
}

.hero-btn {
  background: #ffcc00;
  color: #1b1f3a;
  border: none;
  border-radius: 50px;
  padding: 0.9rem 2.2rem;
  font-size: 1.2rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  transition: all 0.3s ease;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
}
.hero-btn:hover {
  background: #ffdb4d;
  transform: translateY(-3px);
}
.btn-icon {
  font-size: 1.6rem;
}

/* ===== FEATURES SECTION ===== */
.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  padding: 3rem 2rem;
  background: white;
  color: #1b1f3a;
  text-align: center;
}
.feature-card {
  background: #f9f9f9;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease;
}
.feature-card:hover {
  transform: translateY(-5px);
}
.feature-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #007f5f;
}
.feature-card h3 {
  font-size: 1.4rem;
  margin: 0.5rem 0;
}
.feature-card p {
  font-size: 0.95rem;
  opacity: 0.85;
  line-height: 1.5;
}

/* Footer */
.hero-footer {
  text-align: center;
  font-size: 0.85rem;
  padding: 1.5rem;
  background: #1b1f3a;
  opacity: 0.9;
}
</style>
