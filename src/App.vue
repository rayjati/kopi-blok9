<script setup>
import Navbar from "./components/Navbar.vue";
import Hero from "./components/Hero.vue";
import Tentang from "./components/Tentang.vue";
import MenuKopi from "./components/MenuKopi.vue";
import TokohBlok9 from "./components/TokohBlok9.vue"; // <-- Mengimpor seksi cutout tokoh baru
import Lokasi from "./components/Lokasi.vue";
import Footer from "./components/Footer.vue";
</script>

<template>
  <div
    class="min-h-screen selection:bg-kopi-accent/30 selection:text-kopi-dark"
  >
    <!-- Komponen Navigasi Utama -->
    <Navbar />

    <!-- Main Content Grid Menu / Alur Storytelling Kasual -->
    <main>
      <Hero />
      <Tentang />
      <MenuKopi />
      <TokohBlok9 />
      <!-- <-- Disematkan di sini agar cerita zine komiknya mengalir berurutan -->
      <Lokasi />
    </main>

    <!-- Komponen Penutup Halaman -->
    <Footer />
  </div>
</template>
