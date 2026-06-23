<template>
  <section
    id="lokasi"
    class="py-20 bg-[#faf8f5] border-b-4 border-kopi-dark px-6 relative overflow-hidden"
  >
    <!-- Aksen Garis Pola Titik-Titik Komik Pop-Art -->
    <div
      class="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#1e1b18_3px,transparent_3px)] bg-[size:1.5rem_1.5rem]"
    ></div>

    <div class="max-w-4xl mx-auto relative text-center space-y-12">
      <!-- HEADER UTAMA GAYA CORETAN PAPAN TULIS -->
      <div class="space-y-4" data-aos="fade-up">
        <span
          class="inline-block bg-white text-kopi-accent border-2 border-kopi-dark font-black text-xs px-3 py-1 rounded-full uppercase tracking-widest shadow-[2px_2px_0px_0px_#1e1b18] transform -rotate-2"
        >
          📍 MARI BERTAMU // BLOK 9
        </span>
        <h2
          class="text-4xl md:text-6xl font-black text-kopi-dark tracking-tight leading-none"
        >
          Ikuti Wangi Kopinya,<br />
          <span
            class="bg-yellow-200 px-2 border-b-4 border-dashed border-kopi-dark"
            >Sampai ke Rumah Kami.</span
          >
        </h2>
      </div>

      <!-- ALUR PETUNJUK STORYTELLING -->
      <div class="grid md:grid-cols-3 gap-8 text-left relative pt-4">
        <div
          class="hidden md:block absolute top-16 left-[15%] right-[15%] h-1 border-t-4 border-dashed border-kopi-dark/30 z-0"
        ></div>

        <!-- Langkah 1 -->
        <div
          class="relative bg-transparent space-y-2 z-10"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div
            class="w-10 h-10 bg-kopi-cream text-kopi-dark border-3 border-kopi-dark rounded-full flex items-center justify-center font-black text-lg shadow-[3px_3px_0px_0px_#1e1b18]"
          >
            1
          </div>
          <h3 class="text-xl font-black text-kopi-dark">Masuk Area Kencana</h3>
          <p class="text-kopi-dark/80 text-base font-bold leading-snug">
            Arahkan kendaraanmu menuju kawasan hunian legendaris
            <span class="underline decoration-wavy decoration-kopi-accent"
              >Rancaekek Kencana</span
            >.
          </p>
        </div>

        <!-- Langkah 2 -->
        <div
          class="relative bg-transparent space-y-2 z-10"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div
            class="w-10 h-10 bg-kopi-accent text-kopi-dark border-3 border-kopi-dark rounded-full flex items-center justify-center font-black text-lg shadow-[3px_3px_0px_0px_#1e1b18]"
          >
            2
          </div>
          <h3 class="text-xl font-black text-kopi-dark">Cari Blok Sembilan</h3>
          <p class="text-kopi-dark/80 text-base font-bold leading-snug">
            Masuk lebih dalam menyusuri deretan blok rumah yang hangat hingga
            kamu menemukan area
            <span class="bg-kopi-cream px-1 rounded font-black">Blok 9</span>.
          </p>
        </div>

        <!-- Langkah 3 -->
        <div
          class="relative bg-transparent space-y-2 z-10"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div
            class="w-10 h-10 bg-kopi-dark text-white border-3 border-kopi-dark rounded-full flex items-center justify-center font-black text-lg shadow-[3px_3px_0px_0px_#aa7c11]"
          >
            3
          </div>
          <h3 class="text-xl font-black text-kopi-dark">Sampai & Bersulang!</h3>
          <p class="text-kopi-dark/80 text-base font-bold leading-snug">
            Begitu melihat kepulan uap dan sapaan ramah dari teras rumah,
            tandanya kamu sudah
            <span class="text-kopi-accent font-black"
              >siap nyeduh bareng kita</span
            >.
          </p>
        </div>
      </div>

      <!-- BINGKAI PETA BRUTALIST INTERAKTIF (GOOGLE MAPS INTEGRATED) -->
      <div class="pt-4" data-aos="zoom-in" data-aos-delay="400">
        <div
          class="w-full border-4 border-kopi-dark rounded-[12px_40px_16px_35px] bg-white p-4 shadow-[12px_12px_0px_0px_#1e1b18] overflow-hidden group"
        >
          <div class="w-full h-96 relative">
            <!-- Peta Google Maps Asli Aktif Terintegrasi Rancaekek Kencana -->
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15841.154058418339!2d107.73928855541996!3d-6.975246999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68c38f497f12d3%3A0xb7580d1da72e16c4!2sKantor%20Kelurahan%20Rancaekek%20Kencana!5e0!3m2!1sid!2sid!4v1782198187273!5m2!1sid!2sid"
              class="w-full h-full border-0 rounded-[8px_30px_12px_25px]"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>

      <!-- BANNER STIKER CATATAN KAKI -->
      <div
        class="inline-block bg-kopi-dark text-white border-4 border-kopi-dark px-6 py-3 rounded-[30px_10px_25px_8px] font-black tracking-wide text-lg shadow-[4px_4px_0px_0px_#aa7c11] transform -rotate-1 max-w-md"
      >
        🚀 Ketik "KOPI BLOK 9" di Google Maps buat rute tercepat!
      </div>
    </div>
  </section>
</template>
