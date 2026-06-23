import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";

// ==== 1. IMPORT FONT AWESOME ====
import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import {
  faCoffee,
  faMapMarkerAlt,
  faClock,
  faUsers,
  faBookOpen,
  faUser, // <-- TAMBAHKAN INI (Gaya CamelCase)
} from "@fortawesome/free-solid-svg-icons";

// Masukkan ikon-ikon yang digunakan ke dalam library
// Pastikan faUser dimasukkan juga di dalam kurung di bawah ini
library.add(faCoffee, faMapMarkerAlt, faClock, faUsers, faBookOpen, faUser);

// ==== 2. IMPORT AOS (Animate On Scroll) ====
import AOS from "aos";
import "aos/dist/aos.css";

// Inisialisasi AOS dengan konfigurasi durasi animasi
AOS.init({
  duration: 800, // durasi animasi (800ms)
  once: true, // animasi hanya berjalan sekali saat di-scroll ke bawah
});

// ==== 3. INISIALISASI VUE APP ====
const app = createApp(App);

// Daftarkan komponen Font Awesome secara global agar bisa dipakai di semua file .vue
app.component("font-awesome-icon", FontAwesomeIcon);

app.mount("#app");
