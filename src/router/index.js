import { createRouter, createWebHistory } from 'vue-router'
import Login from './views/Login.vue'
import Register from './views/Register.vue'
import ResetPassword from './views/ResetPassword.vue'
import Klarifikasi from './views/Klarifikasi.vue' // nanti kita buat
import DefaultLayout from './layouts/DefaultLayout.vue'
import PersetujuanAdmin from './views/PersetujuanAdmin.vue'
import KlarifikasiList from './views/KlarifikasiList.vue'

const routes = [
  { path: '/', redirect: '/login' }, // ✅ ini penting agar default ke login
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/daftar-klarifikasi', component: KlarifikasiList },
  { path: '/admin-persetujuan', component: PersetujuanAdmin },
  { path: '/reset-password', component: ResetPassword },
  {
    path: '/',
    component: DefaultLayout,
    children: [
      { path: 'klarifikasi', component: Klarifikasi },
      // nanti tambahkan admin & riwayat di sini
    ]
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
