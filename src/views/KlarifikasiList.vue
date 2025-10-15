<template>
    <v-container>
      <v-card>
        <v-card-title>Daftar Klarifikasi BPHTB</v-card-title>
        <v-card-text>
          <v-select
            v-model="filterStatus"
            :items="statusOptions"
            label="Filter Status"
            clearable
            class="mb-4"
          />
  
          <v-data-table
            :items="filteredList"
            :headers="headers"
            item-value="id"
            sort-by="createdAt"
            sort-desc
          >
            <template #item.fotoURL="{ item }">
              <v-img :src="item.fotoURL" max-width="100" />
            </template>
            <template #item.status="{ item }">
              <v-chip :color="statusColor(item.status)" dark>{{ item.status || 'menunggu' }}</v-chip>
            </template>
          </v-data-table>
        </v-card-text>
      </v-card>
    </v-container>
  </template>
  
  <script setup>
  import { ref, onMounted, computed } from 'vue'
  import { db } from '../firebase'
  import { collection, getDocs, query, orderBy } from 'firebase/firestore'
  
  const klarifikasiList = ref([])
  const filterStatus = ref(null)
  
  const headers = [
    { title: 'No Urut', key: 'noUrut' },
    { title: 'No BPHTB', key: 'noBphtb' },
    { title: 'Nama', key: 'nama' },
    { title: 'Keterangan', key: 'keterangan' },
    { title: 'Status', key: 'status' },
    { title: 'Foto', key: 'fotoURL' }
  ]
  
  const statusOptions = ['menunggu', 'disetujui', 'ditolak']
  
  const fetchData = async () => {
    const q = query(collection(db, 'klarifikasi'), orderBy('createdAt', 'desc'))
    const snapshot = await getDocs(q)
    klarifikasiList.value = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  }
  
  const filteredList = computed(() => {
    if (!filterStatus.value) return klarifikasiList.value
    return klarifikasiList.value.filter(item => (item.status || 'menunggu') === filterStatus.value)
  })
  
  const statusColor = (status) => {
    switch (status) {
      case 'disetujui': return 'green'
      case 'ditolak': return 'red'
      default: return 'grey'
    }
  }
  
  onMounted(fetchData)
  </script>
  