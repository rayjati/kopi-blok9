<template>
  <section
    id="beranda"
    class="relative bg-[#faf8f5] border-b-4 border-kopi-dark overflow-hidden py-12 md:py-20"
  >
    <div
      class="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#1e1b18_2px,transparent_2px),linear-gradient(to_bottom,#1e1b18_2px,transparent_2px)] bg-[size:3rem_3rem]"
    ></div>

    <div
      class="relative max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center"
    >
      <!-- Teks Utama -->
      <div class="md:col-span-7 space-y-6" data-aos="fade-right">
        <div
          class="inline-block bg-kopi-cream text-kopi-dark border-4 border-kopi-dark px-4 py-2 rounded-[20px_9px_20px_9px] text-sm font-black tracking-wide shadow-[4px_4px_0px_0px_#1e1b18] transform -rotate-1"
        >
          📍 Kedai Rancaekek Kencana
        </div>

        <h1
          class="text-5xl md:text-7xl font-black text-kopi-dark leading-none tracking-tight"
        >
          Titik Temu <br />
          <span
            class="text-kopi-accent underline decoration-wavy decoration-kopi-dark decoration-3"
            >Hangat & Cerita</span
          >
          <br />
          di Blok Rumah.
        </h1>

        <p
          class="text-kopi-dark/90 text-lg md:text-xl font-bold leading-relaxed max-w-xl bg-white/60 p-4 rounded-xl border-2 border-dashed border-kopi-dark/40"
        >
          Terinspirasi dari kedekatan antar tetangga, KOPI BLOK 9 mengemas rasa
          kehangatan teras rumah ke dalam setiap cangkir kopi susu lokal yang
          jujur dan ramah untuk menemani harimu.
        </p>

        <div class="pt-4 flex flex-wrap gap-6">
          <a
            href="#menu"
            class="bg-kopi-dark text-white border-4 border-kopi-dark font-black text-lg px-8 py-4 rounded-[12px_25px_12px_20px] transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#1e1b18] shadow-[6px_6px_0px_0px_#aa7c11]"
          >
            Lihat Menu Kopi
          </a>
          <a
            href="#lokasi"
            class="bg-kopi-cream text-kopi-dark border-4 border-kopi-dark font-black text-lg px-8 py-4 rounded-[25px_12px_20px_12px] transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#1e1b18] shadow-[6px_6px_0px_0px_#1e1b18]"
          >
            Mampir Yuk!
          </a>
        </div>
      </div>

      <!-- SISI KANAN: DIUBAH MENJADI DOODLE BARISTA INTERAKTIF ALA TUKU -->
      <div
        class="md:col-span-5 relative flex justify-center pt-8 md:pt-0"
        data-aos="fade-left"
      >
        <!-- Balon Obrolan Doodle (Pop-up Cerita) -->
        <div
          class="absolute -top-6 right-4 bg-white border-4 border-kopi-dark text-kopi-dark p-3 rounded-[20px_20px_0px_20px] font-black text-lg shadow-[4px_4px_0px_0px_#1e1b18] transform rotate-3 animate-pulse z-10"
        >
          "Halo Tetangga! 👋"
        </div>

        <!-- Wadah Utama Karakter Doodle -->
        <div class="relative w-72 h-96 flex items-end justify-center">
          <!-- Efek Uap Kopi Melayang (Doodle Effect) -->
          <div
            class="absolute top-12 left-16 flex flex-col gap-1 opacity-60 animate-bounce"
          >
            <span
              class="w-1 h-6 bg-kopi-accent rounded-full transform rotate-12"
            ></span>
            <span
              class="w-1 h-4 bg-kopi-accent rounded-full transform -rotate-12 ml-2"
            ></span>
          </div>

          <!-- ILUSTRASI UTAMA: SVG Barista Ramah Megang Kopi (Hand-drawn Style) -->
          <svg
            viewBox="0 0 200 250"
            class="w-full h-full drop-shadow-[8px_8px_0px_rgba(30,27,24,1)]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <!-- Rambut Coretan Tangan -->
            <path
              d="M60,90 Q50,40 100,40 Q150,40 140,90 Q150,75 130,65 Q100,55 70,70 Z"
              fill="#1e1b18"
              stroke="#1e1b18"
              stroke-width="4"
              stroke-linejoin="round"
            />

            <!-- Muka Doodle -->
            <circle
              cx="100"
              cy="100"
              r="40"
              fill="#faf8f5"
              stroke="#1e1b18"
              stroke-width="4"
            />

            <!-- Mata (Titik Coret Simpel) -->
            <circle cx="85" cy="95" r="5" fill="#1e1b18" />
            <circle cx="115" cy="95" r="5" fill="#1e1b18" />

            <!-- Senyuman Lebar Khas Tuku -->
            <path
              d="M85,115 Q100,135 115,115"
              fill="none"
              stroke="#1e1b18"
              stroke-width="4"
              stroke-linecap="round"
            />

            <!-- Pipi Merona Merah Muda (Blush) -->
            <circle cx="75" cy="105" r="6" fill="#fca5a5" opacity="0.6" />
            <circle cx="125" cy="105" r="6" fill="#fca5a5" opacity="0.6" />

            <!-- Badan & Apron Kedai -->
            <path
              d="M60,140 L140,140 L150,250 L50,250 Z"
              fill="#aa7c11"
              stroke="#1e1b18"
              stroke-width="4"
              stroke-linejoin="round"
            />
            <!-- Tali Apron -->
            <path
              d="M80,140 L80,170 M120,140 L120,170"
              fill="none"
              stroke="#1e1b18"
              stroke-width="4"
            />
            <!-- Kantong Depan -->
            <path
              d="M75,180 L125,180 L120,220 L80,220 Z"
              fill="#1e1b18"
              stroke="#1e1b18"
              stroke-width="4"
            />
            <!-- Logo Cangkir Kecil di Apron -->
            <path
              d="M95,195 H105 V205 H95 Z M105,197 Q110,200 105,203"
              fill="none"
              stroke="#faf8f5"
              stroke-width="2"
            />

            <!-- Tangan Kiri Melambai (Waving Hand) -->
            <path
              d="M140,145 Q175,110 170,90 Q160,80 150,105 L138,135"
              fill="#faf8f5"
              stroke="#1e1b18"
              stroke-width="4"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="animate-pulse"
            />

            <!-- Tangan Kanan Menyodorkan Cangkir Kopi -->
            <path
              d="M60,150 Q25,160 35,190 L55,185"
              fill="#faf8f5"
              stroke="#1e1b18"
              stroke-width="4"
              stroke-linecap="round"
            />

            <!-- Gelas Kopi Kertas (Paper Cup) -->
            <g transform="translate(15, 170) rotate(-5)">
              <polygon
                points="5,10 30,10 25,40 10,40"
                fill="#faf8f5"
                stroke="#1e1b18"
                stroke-width="4"
                stroke-linejoin="round"
              />
              <!-- Tutup Gelas -->
              <rect
                x="2"
                y="4"
                width="31"
                height="6"
                rx="2"
                fill="#1e1b18"
                stroke="#1e1b18"
                stroke-width="2"
              />
              <!-- Sablon Garis Gelas -->
              <line
                x1="8"
                y1="25"
                x2="27"
                y2="25"
                stroke="#aa7c11"
                stroke-width="4"
              />
            </g>
          </svg>

          <!-- Label Papan Tulis Kapur Kecil Bawah Karakter -->
          <div
            class="absolute -bottom-4 bg-kopi-dark text-kopi-cream font-black text-sm px-4 py-1 rounded-md border-2 border-white transform rotate-1 shadow-md"
          >
            Cup Kopi Tetangga v1.0
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
