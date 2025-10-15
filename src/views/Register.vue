<template>
    <v-container>
      <v-form @submit.prevent="register">
        <v-text-field v-model="email" label="Email" required />
        <v-text-field v-model="password" label="Password" type="password" required />
        <v-btn type="submit" color="primary">Daftar</v-btn>
      </v-form>
    </v-container>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { createUserWithEmailAndPassword } from 'firebase/auth'
  import { auth, db } from '../firebase'
  import { setDoc, doc } from 'firebase/firestore'
  
  const email = ref('')
  const password = ref('')
  const router = useRouter()
  
  const register = async () => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email.value, password.value)
      await setDoc(doc(db, 'users', userCredential.user.uid), {
        email: email.value,
        role: 'user'
      })
      router.push('/klarifikasi')
    } catch (err) {
      alert(err.message)
    }
  }
  </script>
  