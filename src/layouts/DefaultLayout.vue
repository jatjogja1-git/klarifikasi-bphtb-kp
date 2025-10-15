<template>
    <v-app>
      <v-navigation-drawer app v-model="drawer" permanent>
        <v-list>
          <v-list-item title="Klarifikasi" to="/klarifikasi" />
          <v-list-item title="Logout" @click="logout" />
        </v-list>
      </v-navigation-drawer>
  
      <v-app-bar app color="primary" dark>
        <v-app-bar-title>Klarifikasi BPHTB</v-app-bar-title>
      </v-app-bar>
  
      <v-main>
        <v-container>
          <router-view />
        </v-container>
      </v-main>
    </v-app>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { signOut } from 'firebase/auth'
  import { auth } from '../firebase'
  
  const drawer = ref(true)
  const router = useRouter()
  
  const logout = async () => {
    await signOut(auth)
    router.push('/login')
  }
  </script>
  