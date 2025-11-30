<template>
  <div class="min-h-screen p-6 bg-gradient-to-b from-purple-50 to-white">

    <!-- Greeting -->
    <h2 class="text-3xl font-bold">Selamat Datang 👋</h2>
    <p class="text-gray-500 mb-6">Ringkasan aktivitas dokumen Anda</p>

    <!-- Statistik -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-5 mb-10">
      <StatCard icon="📥" iconBg="bg-blue-100" :value="35" label="Total Pengajuan" />
      <StatCard icon="✔" iconBg="bg-green-100" :value="10" label="Disetujui" />
      <StatCard icon="✖" iconBg="bg-red-100" :value="5" label="Ditolak" />
      <StatCard icon="⏳" iconBg="bg-yellow-100" :value="20" label="Menunggu" />
    </div>

    <!-- Quick Menu -->
    <h3 class="text-lg font-semibold mb-3">Akses Cepat</h3>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
      <QuickActionCard icon="➕" label="Tambah Surat" />
      <QuickActionCard icon="📄" label="Data Dokumen" />
      <QuickActionCard icon="📝" label="Disposisi" />
      <QuickActionCard icon="📦" label="Arsip" />
    </div>

    <!-- Log Aktivitas -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
      
      <div class="bg-white p-5 rounded-xl shadow">
        <h3 class="font-semibold mb-4">Aktivitas Terbaru</h3>

        <ul class="space-y-3">
          <li class="flex items-center gap-3">
            <span class="text-purple-500 text-xl">📄</span>
            <div>
              <p class="font-semibold">Pengajuan Surat Baru</p>
              <p class="text-xs text-gray-500">5 menit lalu</p>
            </div>
          </li>

          <li class="flex items-center gap-3">
            <span class="text-green-500 text-xl">✔</span>
            <div>
              <p class="font-semibold">Surat disetujui</p>
              <p class="text-xs text-gray-500">1 jam lalu</p>
            </div>
          </li>

          <li class="flex items-center gap-3">
            <span class="text-red-500 text-xl">✖</span>
            <div>
              <p class="font-semibold">Surat ditolak</p>
              <p class="text-xs text-gray-500">3 jam lalu</p>
            </div>
          </li>
        </ul>
      </div>

      <!-- Side Card Kosong, bisa isi fitur baru -->
      <div class="bg-white p-5 rounded-xl shadow">
        <h3 class="font-semibold mb-4">Notifikasi</h3>
        <p class="text-gray-500 text-sm">Belum ada notifikasi terbaru.</p>
      </div>

    </div>

    <!-- Tabel Ringkasan Dokumen -->
    <h3 class="text-lg font-semibold mb-4">Ringkasan Dokumen</h3>

    <div class="bg-white p-5 rounded-xl shadow overflow-x-auto">
      <table class="w-full text-left min-w-[600px]">
        <thead>
          <tr class="border-b text-gray-600">
            <th class="p-2">No</th>
            <th class="p-2">Nama Dokumen</th>
            <th class="p-2">Status</th>
            <th class="p-2">Tanggal</th>
          </tr>
        </thead>

        <tbody>
          <tr class="border-b">
            <td class="p-2">1</td>
            <td class="p-2">Surat Keterangan Aktif</td>
            <td class="p-2 text-green-600">Disetujui</td>
            <td class="p-2">12 Jan 2025</td>
          </tr>

          <tr class="border-b">
            <td class="p-2">2</td>
            <td class="p-2">Permohonan Dana</td>
            <td class="p-2 text-red-600">Ditolak</td>
            <td class="p-2">7 Jan 2025</td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>
</template>

<script setup>
import StatCard from "@/components/StatCard.vue"
import QuickActionCard from "@/components/QuickActionCard.vue"
</script>
