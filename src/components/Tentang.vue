<template>
  <section
    id="tentang"
    class="py-20 bg-[#faf8f5] border-b-4 border-kopi-dark px-6 relative overflow-hidden"
  >
    <div
      class="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#1e1b18_1px,transparent_1px),linear-gradient(to_bottom,#1e1b18_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]"
    ></div>

    <div class="max-w-5xl mx-auto relative">
      <div
        class="mb-16 relative inline-block transform -rotate-1"
        data-aos="fade-up"
      >
        <span
          class="text-xl font-black bg-kopi-accent text-kopi-dark px-3 py-1 border-2 border-kopi-dark rounded-md shadow-[3px_3px_0px_0px_#1e1b18]"
        >
          01 // Cerita Blok Rumah
        </span>
        <h2
          class="text-4xl md:text-6xl font-black text-kopi-dark mt-4 leading-none tracking-tight"
        >
          Bukan Sekadar Kedai,<br />
          Tapi
          <span
            class="bg-yellow-200 px-2 border-b-4 border-dashed border-kopi-dark"
            >Ruang Singgah Tetangga.</span
          >
        </h2>
      </div>

      <div class="grid md:grid-cols-12 gap-12 items-start relative">
        <div
          class="md:col-span-5 flex justify-center relative pt-4"
          data-aos="fade-right"
        >
          <div
            class="absolute -top-4 right-12 bg-white/90 text-kopi-dark border-2 border-kopi-dark px-3 py-0.5 text-xs font-black tracking-wider shadow-[2px_2px_0px_0px_#1e1b18] transform rotate-12 z-20"
          >
            ⭐ OWNER NYEDUH LANGSUNG
          </div>

          <div
            class="w-full max-w-[310px] bg-white border-4 border-kopi-dark p-4 rounded-[4px_30px_8px_25px] shadow-[10px_10px_0px_0px_#1e1b18] transform -rotate-3 hover:rotate-1 transition-transform duration-300"
          >
            <div
              class="w-full h-80 bg-neutral-100 border-3 border-kopi-dark rounded-[4px_20px_4px_20px] overflow-hidden"
            >
              <img
                src="../assets/foto.jpeg"
                alt="Owner Kopi Blok 9"
                class="w-full h-full object-cover grayscale contrast-125"
              />
            </div>
            <div
              class="pt-3 text-center font-black text-xl text-kopi-dark tracking-wide"
            >
              — Ray Jati Kautsar ☕
            </div>
          </div>
        </div>

        <div
          class="md:col-span-7 space-y-8 text-kopi-dark pt-2"
          data-aos="fade-left"
        >
          <div class="relative pl-6 border-l-4 border-kopi-dark border-dashed">
            <span
              class="absolute -left-[14px] top-0 w-6 h-6 bg-kopi-cream border-2 border-kopi-dark rounded-full flex items-center justify-center text-xs font-black"
              >1</span
            >
            <p
              class="text-xl md:text-2xl font-bold leading-relaxed text-kopi-dark/90"
            >
              KOPI BLOK 9 berawal dari kesadaran sederhana: kalau obrolan paling
              jujur dan tawa paling lepas itu
              <span
                class="underline decoration-wavy decoration-kopi-accent decoration-3 font-black"
                >bukan lahir di cafe mewah</span
              >, melainkan di teras depan blok perumahan sambil nyemil gorengan
              hangat.
            </p>
          </div>

          <div class="relative pl-6 border-l-4 border-kopi-dark border-dashed">
            <span
              class="absolute -left-[14px] top-0 w-6 h-6 bg-kopi-cream border-2 border-kopi-dark rounded-full flex items-center justify-center text-xs font-black"
              >2</span
            >
            <p
              class="text-xl md:text-2xl font-bold leading-relaxed text-kopi-dark/90"
            >
              Nongkrong di lingkungan asri
              <span class="bg-kopi-cream px-2 rounded-md font-black"
                >Rancaekek Kencana</span
              >, kami meramu kopi susu lokal yang jujur, ramah di kantong, tanpa
              membatasi sekat atau jarak antar tetangga.
            </p>
          </div>

          <div class="pt-6 grid grid-cols-2 gap-4">
            <div
              class="border-4 border-kopi-dark bg-kopi-dark text-white p-4 rounded-[20px_4px_15px_4px] shadow-[4px_4px_0px_0px_#aa7c11] transform -rotate-1 hover:rotate-0 transition-transform"
            >
              <div class="text-4xl font-black text-kopi-accent">100%</div>
              <div
                class="text-xs font-black tracking-tight uppercase text-neutral-300 mt-1"
              >
                Kopi Lokal Racikan Warga Blok
              </div>
            </div>

            <div
              class="border-4 border-kopi-dark bg-white p-4 rounded-[4px_15px_4px_20px] shadow-[4px_4px_0px_0px_#1e1b18] transform rotate-2 hover:rotate-0 transition-transform"
            >
              <div
                class="text-xs font-black uppercase tracking-wider text-kopi-accent"
              >
                🕒 Buka Tiap Hari
              </div>
              <div class="text-2xl font-black mt-1 text-kopi-dark leading-none">
                10.00 - 22.00
              </div>
              <div class="text-[10px] font-bold text-kopi-dark/50 mt-1">
                Mari mampir sehabis produktivitas!
              </div>
            </div>
          </div>

          <div class="pt-4 text-center md:text-left">
            <span
              class="inline-block bg-white text-kopi-dark border-2 border-dashed border-kopi-dark/60 px-4 py-2 rounded-xl text-sm font-bold tracking-wide transform -rotate-1"
            >
              💬 "Pintu teras rumah kami selalu terbuka lebar buat kamu."
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
