<template>
    <div class="home-page">
        <header>
            <h1>Welcome to SPMO QR Scanner</h1>
        </header>
        <main>
            <p>Scan QR codes quickly and easily.</p>
            <router-link to="/scan">
                <button class="scan-btn">Start Scanning</button>
            </router-link>
        </main>
    </div>
</template>

<script setup>
</script>

<style scoped>
.home-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    background: #f5f6fa;
}

header h1 {
    margin-bottom: 1rem;
    color: #2d3436;
}

.scan-btn {
    padding: 0.75rem 1.5rem;
    font-size: 1.1rem;
    background: #0984e3;
    color: #fff;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.2s;
}

.scan-btn:hover {
    background: #74b9ff;
}
</style>