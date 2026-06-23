<template>
  <section
    id="menu"
    class="py-20 bg-[#f4ebd0]/30 border-b-4 border-kopi-dark px-6 overflow-hidden"
  >
    <div class="max-w-6xl mx-auto">
      <div class="mb-12 inline-block transform -rotate-1" data-aos="fade-up">
        <h2
          class="text-4xl md:text-6xl font-black text-kopi-dark tracking-tight leading-none"
        >
          LINI PRODUK <br />
          <span
            class="text-kopi-accent underline decoration-wavy decoration-kopi-dark decoration-2"
            >KOPI BLOK 9</span
          >
        </h2>
      </div>

      <div
        class="grid lg:grid-cols-12 border-4 border-kopi-dark rounded-3xl bg-white shadow-[12px_12px_0px_0px_#1e1b18] overflow-hidden"
      >
        <div
          class="lg:col-span-6 border-b-4 lg:border-b-0 lg:border-r-4 border-kopi-dark bg-neutral-50 flex flex-col justify-between"
        >
          <div
            class="p-4 flex-grow flex items-center justify-center min-h-[400px] relative bg-[radial-gradient(#1e1b18_1px,transparent_1px)] bg-[size:1rem_1rem] opacity-90"
          >
            <div
              class="w-full max-w-sm border-4 border-kopi-dark rounded-2xl bg-white p-3 shadow-[6px_6px_0px_0px_#1e1b18] transform rotate-1 overflow-hidden"
            >
              <img
                :src="getImageUrl(activeMenu.imageName)"
                :alt="activeMenu.name"
                class="w-full h-72 object-cover border-2 border-kopi-dark rounded-xl bg-kopi-cream/25"
              />
            </div>
          </div>

          <div
            class="border-t-4 border-kopi-dark flex font-black text-lg md:text-xl"
          >
            <div
              class="bg-kopi-accent text-kopi-dark px-6 py-4 border-r-4 border-kopi-dark flex items-center gap-2 shrink-0"
            >
              <font-awesome-icon icon="fa-solid fa-coffee" />
              <span>{{ activeMenu.name }}</span>
            </div>
            <div
              class="bg-white text-kopi-dark/80 px-6 py-4 flex items-center w-full uppercase text-sm tracking-wider"
            >
              ✨ {{ activeMenu.recipe }}
            </div>
          </div>
        </div>

        <div
          class="lg:col-span-6 bg-[#faf8f5] p-6 flex flex-col justify-between space-y-8"
        >
          <div>
            <div
              class="grid grid-cols-4 border-4 border-kopi-dark rounded-xl overflow-hidden font-black text-xs md:text-sm shadow-[4px_4px_0px_0px_#1e1b18]"
            >
              <button
                v-for="cat in categories"
                :key="cat"
                @click="changeCategory(cat)"
                :class="[
                  activeCategory === cat
                    ? 'bg-kopi-accent text-kopi-dark'
                    : 'bg-white text-kopi-dark/70 hover:bg-kopi-cream/50',
                  'py-3 text-center border-r-2 last:border-r-0 border-kopi-dark transition-colors uppercase tracking-wide',
                ]"
              >
                {{ cat }}
              </button>
            </div>

            <div
              class="mt-8 space-y-4 max-h-[260px] overflow-y-auto pr-2 custom-scrollbar"
            >
              <div class="grid grid-cols-2 gap-4">
                <div
                  v-for="item in filteredMenus"
                  :key="item.name"
                  @click="activeMenu = item"
                  :class="[
                    activeMenu.name === item.name
                      ? 'bg-white border-4 shadow-[4px_4px_0px_0px_#1e1b18]'
                      : 'border-2 border-dashed opacity-70 hover:opacity-100 bg-transparent',
                    'border-kopi-dark p-4 rounded-xl cursor-pointer flex items-center justify-between transition-all duration-150',
                  ]"
                >
                  <div class="flex items-center gap-3">
                    <font-awesome-icon
                      icon="fa-solid fa-coffee"
                      class="text-kopi-dark/60 text-base"
                    />
                    <span
                      class="font-black text-base md:text-lg text-kopi-dark"
                      >{{ item.name }}</span
                    >
                  </div>
                  <span
                    class="font-black text-sm bg-kopi-cream px-2 py-0.5 rounded border border-kopi-dark/20 text-kopi-accent"
                    >{{ item.price }}</span
                  >
                </div>
              </div>
            </div>

            <p
              class="text-center font-black text-xs text-kopi-dark/50 mt-4 tracking-widest"
            >
              * 100% Menggunakan Biji Kopi Pilihan Pilihan Warga
            </p>
          </div>

          <div
            class="border-4 border-kopi-dark rounded-xl bg-white p-4 shadow-[4px_4px_0px_0px_#1e1b18]"
          >
            <div class="grid grid-cols-5 gap-2 text-center">
              <div
                v-for="ing in ingredients"
                :key="ing.name"
                class="flex flex-col items-center p-1 border border-dotted border-kopi-dark/30 rounded-lg"
              >
                <span class="text-lg">{{ ing.icon }}</span>
                <span
                  class="text-[10px] font-black uppercase tracking-tighter text-kopi-dark/70 mt-1"
                  >{{ ing.name }}</span
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from "vue";

const categories = ["White-Milk", "Black", "Non-Coffee", "Kudapan"];
const activeCategory = ref("White-Milk");

// 1. Tambahkan properti 'imageName' yang sesuai dengan nama file fotomu di folder assets
const menus = ref([
  {
    name: "Kopi Susu Blok 9",
    category: "White-Milk",
    price: "18K",
    recipe: "Espresso + Arenga Sugar + Fresh Milk + Creamer",
    imageName: "kopi-susu.jpg", // <-- Ganti dengan nama file aslimu di folder src/assets/
  },
  {
    name: "Creamy Blok Latte",
    category: "White-Milk",
    price: "20K",
    recipe: "Double Espresso + Extra Textured Milk",
    imageName: "latte.jpg",
  },
  {
    name: "Cappuccino",
    category: "White-Milk",
    price: "18K",
    recipe: "Espresso + Foam Milk Thick + Cocoa Powder Dust",
    imageName: "cappuchino.jfif",
  },
  {
    name: "Kencana Americano",
    category: "Black",
    price: "15K",
    recipe: "Double Shot Espresso + Pure Mineral Water",
    imageName: "americano.jpg",
  },
  {
    name: "Espresso Single",
    category: "Black",
    price: "12K",
    recipe: "Single Shot Pure Espresso Concentrate",
    imageName: "espresso.html", // (atau gunakan ekstensi gambar .jpg/.png)
  },
  {
    name: "Matcha Latte",
    category: "Non-Coffee",
    price: "19K",
    recipe: "Pure Japanese Uji Matcha + Sweetened Milk",
    imageName: "matcha.jpg",
  },
  {
    name: "Chocolate Ice",
    category: "Non-Coffee",
    price: "18K",
    recipe: "Artisan Dark Chocolate Blend + Fresh Milk",
    imageName: "chocolate.jpg",
  },
  {
    name: "Tahu Walik Blok 9",
    category: "Kudapan",
    price: "15K",
    recipe: "Crispy Tahu Walik + Spicy Sambal Kecap Cocol",
    imageName: "tahu-walik.jpg",
  },
  {
    name: "Cireng Kencana",
    category: "Kudapan",
    price: "12K",
    recipe: "Chewy Traditional Cireng + Rujak Sauce Spice",
    imageName: "cireng.jpg",
  },
]);

const activeMenu = ref(menus.value[0]);

const filteredMenus = computed(() => {
  return menus.value.filter((item) => item.category === activeCategory.value);
});

// Otomatis mengganti menu display kiri ketika kategori tab diubah
const changeCategory = (cat) => {
  activeCategory.value = cat;
  if (filteredMenus.value.length > 0) {
    activeMenu.value = filteredMenus.value[0];
  }
};

// 2. FUNGSI RESOLVER GAMBAR DINAMIS VITE LOKAL
// Fungsi ini bertugas memetakan string nama file langsung ke folder src/assets/
const getImageUrl = (name) => {
  return new URL(`../assets/${name}`, import.meta.url).href;
};

const ingredients = [
  { name: "Espresso", icon: "⚫" },
  { name: "Milk Foam", icon: "☁️" },
  { name: "Fresh Milk", icon: "🥛" },
  { name: "Arenga Sugar", icon: "🍯" },
  { name: "Creamer", icon: "🌾" },
];
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #1e1b18;
  border-radius: 10px;
}
</style>
