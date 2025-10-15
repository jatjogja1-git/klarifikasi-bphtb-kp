<template>
    <v-container>
      <v-card>
        <v-card-title>Riwayat Klarifikasi BPHTB</v-card-title>
        <v-card-text>
          <v-data-table :items="klarifikasiList" :headers="headers" item-value="id" sort-by="createdAt" sort-desc />
  
          <v-row class="mt-4" justify="end">
            <v-btn color="primary" @click="exportToExcel">Ekspor ke Excel</v-btn>
            <v-btn color="red" class="ml-2" @click="exportToPDF">Ekspor ke PDF</v-btn>
          </v-row>
        </v-card-text>
      </v-card>
    </v-container>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue'
  import { db } from '../firebase'
  import { collection, getDocs, query, orderBy } from 'firebase/firestore'
  import * as XLSX from 'xlsx'
  import jsPDF from 'jspdf'
  import 'jspdf-autotable'
  
  const klarifikasiList = ref([])
  const headers = [
    { title: 'No Urut', key: 'noUrut' },
    { title: 'No BPHTB', key: 'noBphtb' },
    { title: 'Nama', key: 'nama' },
    { title: 'Keterangan', key: 'keterangan' },
    { title: 'Status', key: 'status' },
    { title: 'Foto', key: 'fotoURL' }
  ]
  
  const fetchData = async () => {
    const q = query(collection(db, 'klarifikasi'), orderBy('createdAt', 'desc'))
    const snapshot = await getDocs(q)
    klarifikasiList.value = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  }
  
  const exportToExcel = () => {
    const data = klarifikasiList.value.map(item => ({
      'No Urut': item.noUrut,
      'No BPHTB': item.noBphtb,
      'Nama': item.nama,
      'Keterangan': item.keterangan,
      'Status': item.status,
      'Foto': item.fotoURL
    }))
    const worksheet = XLSX.utils.json_to_sheet(data)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Riwayat Klarifikasi')
    XLSX.writeFile(workbook, 'riwayat_klarifikasi.xlsx')
  }
  
  const exportToPDF = () => {
    const doc = new jsPDF()
    const rows = klarifikasiList.value.map(item => [
      item.noUrut,
      item.noBphtb,
      item.nama,
      item.keterangan,
      item.status,
      item.fotoURL
    ])
    doc.autoTable({
      head: [['No Urut', 'No BPHTB', 'Nama', 'Keterangan', 'Status', 'Foto']],
      body: rows
    })
    doc.save('riwayat_klarifikasi.pdf')
  }
  
  onMounted(fetchData)
  </script>
  