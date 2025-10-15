<template>
  <v-container>
    <v-form @submit.prevent="submitForm">
      <v-text-field v-model="noUrut" label="Nomor Urut" required />
      <v-text-field v-model="noBphtb" label="Nomor BPHTB" required />
      <v-text-field v-model="nama" label="Nama" required />
      <v-textarea v-model="keterangan" label="Keterangan" required />
      <v-file-input v-model="foto" label="Foto Selfie" accept="image/*" required />
      <v-btn type="submit" color="primary">Kirim Klarifikasi</v-btn>
    </v-form>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { db, storage } from '../firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage'

const noUrut = ref('')
const noBphtb = ref('')
const nama = ref('')
const keterangan = ref('')
const foto = ref(null)

const submitForm = async () => {
  try {
    // Upload foto ke Firebase Storage
    const file = foto.value
    const storagePath = `selfie/${Date.now()}_${file.name}`
    const fileRef = storageRef(storage, storagePath)
    await uploadBytes(fileRef, file)
    const fotoURL = await getDownloadURL(fileRef)

    // Simpan data ke Firestore
    await addDoc(collection(db, 'klarifikasi'), {
      noUrut: noUrut.value,
      noBphtb: noBphtb.value,
      nama: nama.value,
      keterangan: keterangan.value,
      fotoURL,
      createdAt: serverTimestamp()
    })

    alert('Klarifikasi berhasil dikirim!')
    // Reset form
    noUrut.value = ''
    noBphtb.value = ''
    nama.value = ''
    keterangan.value = ''
    foto.value = null
  } catch (err) {
    alert('Gagal kirim: ' + err.message)
  }
}
</script>
