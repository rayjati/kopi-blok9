<template>
  <nav
    class="sticky top-0 bg-[#faf8f5] border-b-4 border-kopi-dark z-50 px-6 py-4 transition-all duration-200"
  >
    <div class="max-w-6xl mx-auto flex justify-between items-center">
      <!-- Logo / Nama Brand (Gaya Coretan Spidol) -->
      <a
        href="#beranda"
        class="text-2xl font-black tracking-wide text-kopi-dark flex items-center gap-2 hover:scale-105 transition-transform"
      >
        <font-awesome-icon
          icon="fa-solid fa-coffee"
          class="text-kopi-accent drop-shadow-[2px_2px_0px_#1e1b18]"
        />
        <span
          class="underline decoration-wavy decoration-kopi-accent decoration-2"
          >KOPI BLOK 9</span
        >
      </a>

      <!-- Navigasi Menu Desktop (Gaya Teks Komik) -->
      <!-- Menambahkan link ke #tokoh-blok9 di desktop juga agar konsisten -->
      <div class="hidden md:flex space-x-8 font-black text-xl text-kopi-dark">
        <a
          href="#beranda"
          class="hover:text-kopi-accent hover:skew-x-6 transition-all duration-150"
          >Beranda</a
        >
        <a
          href="#tentang"
          class="hover:text-kopi-accent hover:-skew-x-6 transition-all duration-150"
          >Tentang Kami</a
        >
        <a
          href="#menu"
          class="hover:text-kopi-accent hover:skew-x-6 transition-all duration-150"
          >Menu Kopi</a
        >
        <a
          href="#tokoh-blok9"
          class="hover:text-kopi-accent hover:-skew-x-6 transition-all duration-150"
          >Tokoh</a
        >
        <a
          href="#lokasi"
          class="hover:text-kopi-accent hover:skew-x-6 transition-all duration-150"
          >Lokasi</a
        >
      </div>

      <!-- Kanan: Badge & Tombol Menu Mobile -->
      <div class="flex items-center gap-4">
        <!-- Badge Tetangga ala Label Tempel -->
        <div
          class="hidden sm:inline-block bg-white text-kopi-dark border-3 border-kopi-dark text-sm px-3 py-1 rounded-[8px_15px_6px_12px] font-black shadow-[3px_3px_0px_0px_#aa7c11] transform rotate-2"
        >
          #TetanggaBlok9
        </div>

        <!-- Tombol Hamburger Mobile (Gaya Kotak Doodle) -->
        <button
          @click="toggleMenu"
          class="md:hidden bg-kopi-cream text-kopi-dark border-3 border-kopi-dark p-2 rounded-xl shadow-[3px_3px_0px_0px_#1e1b18] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#1e1b18] active:translate-x-[2px] active:translate-y-[2px] transition-all z-50 relative"
          aria-label="Toggle Menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6 stroke-[3px]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              v-if="!isMenuOpen"
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- MENU MOBILE OVERLAY: STORYTELLING FULL SCREEN (Gaya Buku Diari Tetangga) -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform translate-x-full"
      enter-to-class="transform translate-x-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform translate-x-0"
      leave-to-class="transform translate-x-full"
    >
      <div
        v-if="isMenuOpen"
        class="fixed inset-0 w-full h-screen bg-[#faf8f5] md:hidden z-40 flex flex-col p-8 overflow-y-auto"
      >
        <!-- Latar Belakang Tekstur Kertas Kotak Sketsa -->
        <div
          class="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#1e1b18_1px,transparent_1px),linear-gradient(to_bottom,#1e1b18_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none"
        ></div>

        <!-- BAGIAN ATAS: Identitas / Header Buku -->
        <div
          class="relative pt-12 flex justify-between items-start border-b-4 border-dashed border-kopi-dark/20 pb-6 flex-shrink-0"
        >
          <div>
            <h3 class="text-3xl font-black text-kopi-dark">
              DAFTAR ISI CERITA
            </h3>
            <p class="text-sm font-bold text-kopi-accent mt-1">
              Silakan pilih lembaran halaman kedai 📖
            </p>
          </div>
        </div>

        <!-- BAGIAN TENGAH: Tautan Menu Utama Gaya Navigasi Komik Jalur Vertikal -->
        <!-- Menggunakan flex-grow agar mengisi ruang yang ada -->
        <div
          class="relative flex-grow py-12 space-y-6 flex flex-col justify-center font-black text-3xl text-left"
        >
          <!-- Menu 1 -->
          <a
            href="#beranda"
            @click="toggleMenu"
            class="group flex items-center gap-4 py-1 hover:text-kopi-accent transition-colors"
          >
            <span
              class="w-10 h-10 bg-kopi-cream border-2 border-kopi-dark rounded-xl flex items-center justify-center text-lg shadow-[3px_3px_0px_0px_#1e1b18] group-hover:rotate-6 transition-transform"
              >🏠</span
            >
            <span
              class="underline decoration-dashed decoration-2 underline-offset-4"
              >01 // Beranda Utama</span
            >
          </a>

          <!-- Menu 2 -->
          <a
            href="#tentang"
            @click="toggleMenu"
            class="group flex items-center gap-4 py-1 hover:text-kopi-accent transition-colors"
          >
            <span
              class="w-10 h-10 bg-white border-2 border-kopi-dark rounded-xl flex items-center justify-center text-lg shadow-[3px_3px_0px_0px_#1e1b18] group-hover:-rotate-6 transition-transform"
              >☕</span
            >
            <span
              class="underline decoration-dashed decoration-2 underline-offset-4"
              >02 // Cerita Tentang Kami</span
            >
          </a>

          <!-- Menu 3 -->
          <a
            href="#menu"
            @click="toggleMenu"
            class="group flex items-center gap-4 py-1 hover:text-kopi-accent transition-colors"
          >
            <span
              class="w-10 h-10 bg-kopi-accent text-kopi-dark border-2 border-kopi-dark rounded-xl flex items-center justify-center text-lg shadow-[3px_3px_0px_0px_#1e1b18] group-hover:rotate-6 transition-transform"
              >📜</span
            >
            <span
              class="underline decoration-dashed decoration-2 underline-offset-4"
              >03 // Lini Racikan Kopi</span
            >
          </a>

          <!-- Menu BARU: Tokoh Blok 9 -->
          <a
            href="#tokoh-blok9"
            @click="toggleMenu"
            class="group flex items-center gap-4 py-1 hover:text-kopi-accent transition-colors"
          >
            <span
              class="w-10 h-10 bg-white border-2 border-kopi-dark rounded-xl flex items-center justify-center text-lg shadow-[3px_3px_0px_0px_#1e1b18] group-hover:-rotate-6 transition-transform"
              >📖</span
            >
            <span
              class="underline decoration-dashed decoration-2 underline-offset-4"
              >04 // Jejak Para Tokoh</span
            >
          </a>

          <!-- Menu 4 (Penomoran disesuaikan jadi 05) -->
          <a
            href="#lokasi"
            @click="toggleMenu"
            class="group flex items-center gap-4 py-1 hover:text-kopi-accent transition-colors"
          >
            <span
              class="w-10 h-10 bg-kopi-cream border-2 border-kopi-dark rounded-xl flex items-center justify-center text-lg shadow-[3px_3px_0px_0px_#1e1b18] group-hover:rotate-6 transition-transform"
              >📍</span
            >
            <span
              class="underline decoration-dashed decoration-2 underline-offset-4"
              >05 // Denah Rancaekek</span
            >
          </a>
        </div>

        <!-- BAGIAN BAWAH: Storytelling Info Mini (Scrapbook Footer) -->
        <div
          class="relative border-t-4 border-dashed border-kopi-dark/20 pt-6 space-y-4 flex-shrink-0"
        >
          <!-- Mini Info Mading Jadwal Kedai -->
          <div
            class="bg-white border-3 border-kopi-dark p-4 rounded-2xl shadow-[4px_4px_0px_0px_#1e1b18] transform -rotate-1"
          >
            <p
              class="text-sm font-black text-kopi-accent uppercase tracking-wider"
            >
              🕒 Jam Menyeduh Hari Ini:
            </p>
            <p class="text-xl font-black text-kopi-dark mt-0.5">
              10.00 - 22.00 WIB
            </p>
            <p
              class="text-[11px] font-bold text-kopi-dark/50 leading-tight mt-1"
            >
              Kami tunggu kedatanganmu di teras rumah Blok 9 Rancaekek Kencana!
            </p>
          </div>

          <!-- Label Tagar Komunitas Tempel -->
          <div
            class="flex justify-between items-center text-xs font-bold text-kopi-dark/40 pt-2"
          >
            <p>© 2026 KOPI BLOK 9</p>
            <div
              class="bg-kopi-cream text-kopi-dark border-2 border-kopi-dark px-2 py-0.5 rounded font-black tracking-tighter"
            >
              #TetanggaBlok9
            </div>
          </div>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref } from "vue";

const isMenuOpen = ref(false);

// Fungsi untuk membuka/tutup menu sekaligus mengunci scroll body belakang agar rapi
const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
  if (isMenuOpen.value) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }
};
</script>
