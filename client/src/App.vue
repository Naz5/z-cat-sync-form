<script setup lang="ts">
import ZohoForm from './components/zoho/ZohoForm.vue'
import SuccessBanner from './components/ui/SuccessBanner.vue'
import { useZohoStore } from './stores/zohoStore'

const store = useZohoStore()
</script>

<template>
  <div class="min-h-screen py-12 px-4">
    <ZohoForm v-if="!store.success" />
    <SuccessBanner v-else />
  </div>
</template>

<style>
/* Global transitions */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
