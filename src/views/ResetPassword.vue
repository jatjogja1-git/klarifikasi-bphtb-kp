<template>
    <v-container>
      <v-form @submit.prevent="resetPassword">
        <v-text-field v-model="email" label="Email" required />
        <v-btn type="submit" color="primary">Kirim Link Reset</v-btn>
      </v-form>
    </v-container>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import { sendPasswordResetEmail } from 'firebase/auth'
  import { auth } from '../firebase'
  
  const email = ref('')
  
  const resetPassword = async () => {
    try {
      await sendPasswordResetEmail(auth, email.value)
      alert('Email reset password telah dikirim.')
    } catch (err) {
      alert(err.message)
    }
  }
  </script>
  