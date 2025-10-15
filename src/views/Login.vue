<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card>
          <v-card-title class="text-h5">Login</v-card-title>
          <v-card-text>
            <v-form @submit.prevent="login">
              <v-text-field v-model="email" label="Email" required />
              <v-text-field v-model="password" label="Password" type="password" required />
              <v-btn type="submit" color="primary" block>Login</v-btn>
              <v-btn text block @click="goToReset">Lupa Password?</v-btn>
              <v-divider class="my-4" />
              <v-btn text block @click="goToRegister">Belum punya akun? Daftar di sini</v-btn>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'

const email = ref('')
const password = ref('')
const router = useRouter()

const login = async () => {
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
    router.push('/klarifikasi') // arahkan ke halaman utama setelah login
  } catch (err) {
    alert('Login gagal: ' + err.message)
  }
}

const goToReset = () => router.push('/reset-password')
const goToRegister = () => router.push('/register') // ✅ untuk pengguna baru
</script>
