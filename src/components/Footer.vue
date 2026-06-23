<template>
  <footer
    class="bg-kopi-dark text-white border-t-8 border-double border-kopi-accent px-6 py-12 relative overflow-hidden"
  >
    <div
      class="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:2rem_2rem]"
    ></div>

    <div class="max-w-6xl mx-auto relative space-y-10">
      <div
        class="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 border-b-4 border-dashed border-white/20 pb-10"
      >
        <div class="text-center md:text-left space-y-3 max-w-sm">
          <h3
            class="text-3xl font-black text-kopi-accent tracking-wide transform -rotate-1 inline-block"
          >
            KOPI BLOK 9
          </h3>
          <p class="text-neutral-300 text-lg font-bold leading-snug">
            Maturnuwun sudah mampir! Di sini, setiap cangkir adalah jembatan
            cerita. Sampai ketemu lagi di teras rumah berikutnya di kawasan
            <span class="text-kopi-accent">Rancaekek Kencana</span>.
          </p>
        </div>

        <div
          class="flex flex-wrap justify-center gap-6 text-xl font-black text-white"
        >
          <a
            href="#beranda"
            class="hover:text-kopi-accent hover:underline decoration-wavy decoration-3 transition-all"
            >📖 Beranda</a
          >
          <a
            href="#tentang"
            class="hover:text-kopi-accent hover:underline decoration-wavy decoration-3 transition-all"
            >☕ Tentang</a
          >
          <a
            href="#menu"
            class="hover:text-kopi-accent hover:underline decoration-wavy decoration-3 transition-all"
            >📜 Menu</a
          >
          <a
            href="#lokasi"
            class="hover:text-kopi-accent hover:underline decoration-wavy decoration-3 transition-all"
            >📍 Lokasi</a
          >
        </div>

        <div class="flex gap-4">
          <a
            href="https://instagram.com"
            target="_blank"
            class="w-12 h-12 bg-white text-kopi-dark border-3 border-kopi-dark rounded-xl flex items-center justify-center text-xl shadow-[3px_3px_0px_0px_#aa7c11] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#1e1b18] transition-all transform rotate-6"
          >
            📸
          </a>
          <a
            href="https://tiktok.com"
            target="_blank"
            class="w-12 h-12 bg-white text-kopi-dark border-3 border-kopi-dark rounded-xl flex items-center justify-center text-xl shadow-[3px_3px_0px_0px_#aa7c11] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#1e1b18] transition-all transform -rotate-6"
          >
            🎵
          </a>
        </div>
      </div>

      <div
        class="flex flex-col sm:flex-row justify-between items-center text-base font-bold text-neutral-400 gap-4"
      >
        <div class="flex items-center gap-2">
          <span>📝</span>
          <p>&copy; 2026 KOPI BLOK 9. Dirajut penuh kehangatan antar warga.</p>
        </div>

        <div
          class="bg-white text-kopi-dark border-2 border-kopi-dark px-3 py-1 rounded-md text-xs font-black tracking-wider shadow-[3px_3px_0px_0px_#aa7c11] transform rotate-1"
        >
          #TetanggaBlok9 #RancaekekKencana
        </div>
      </div>
    </div>
  </footer>
</template>
