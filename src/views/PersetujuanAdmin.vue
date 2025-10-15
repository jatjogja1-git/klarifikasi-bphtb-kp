<template>
    <v-container>
      <v-card>
        <v-card-title>Persetujuan Klarifikasi BPHTB</v-card-title>
        <v-card-text>
          <v-data-table :items="klarifikasiList" :headers="headers" item-value="id" sort-by="createdAt" sort-desc>
            <template #item.actions="{ item }">
              <v-btn color="green" @click="approve(item.id)">Setujui</v-btn>
              <v-btn color="red" @click="reject(item.id)">Tolak</v-btn>
            </template>
          </v-data-table>
        </v-card-text>
      </v-card>
    </v-container>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue'
  import { db } from '../firebase'
  import { collection, getDocs, updateDoc, doc, query, orderBy } from 'firebase/firestore'
  
  const klarifikasiList = ref([])
  const headers = [
    { title: 'No Urut', key: 'noUrut' },
    { title: 'No BPHTB', key: 'noBphtb' },
    { title: 'Nama', key: 'nama' },
    { title: 'Keterangan', key: 'keterangan' },
    { title: 'Foto', key: 'fotoURL' },
    { title: 'Actions', key: 'actions', sortable: false }
  ]
  
  const fetchData = async () => {
    const q = query(collection(db, 'klarifikasi'), orderBy('createdAt', 'desc'))
    const snapshot = await getDocs(q)
    klarifikasiList.value = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  }
  
  const approve = async (id) => {
    await updateDoc(doc(db, 'klarifikasi', id), {
      status: 'disetujui',
      approvedAt: new Date()
    })
    fetchData()
  }
  
  const reject = async (id) => {
    await updateDoc(doc(db, 'klarifikasi', id), {
      status: 'ditolak',
      approvedAt: new Date()
    })
    fetchData()
  }
  
  onMounted(fetchData)
  </script>
  