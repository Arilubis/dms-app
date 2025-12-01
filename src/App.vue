<template>
  <div class="flex">

    <!-- Sidebar -->
    <Sidebar />

    <!-- Konten Utama -->
    <div class="flex-1 min-h-screen bg-gray-50">

      <!-- HEADER BAR (HANYA DI SINI) -->
      <HeaderBar />

      <!-- VIEW UTAMA -->
      <div class="p-6">
        <Dashboard />
      </div>

    </div>

  </div>
</template>

<script setup>
import Sidebar from "./components/Sidebar.vue";
import HeaderBar from "./components/HeaderBar.vue";
import Dashboard from "./Views/Dashboard.vue";
</script>