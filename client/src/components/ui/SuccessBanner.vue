<script setup lang="ts">
import { useZohoStore } from '../../stores/zohoStore'
import { CheckCircle2, ExternalLink, RefreshCw } from 'lucide-vue-next'

const store = useZohoStore()
</script>

<template>
  <div class="max-w-2xl mx-auto mt-8 bg-green-50 border border-green-100 rounded-2xl p-8 shadow-sm">
    <div class="flex items-center gap-4 mb-6">
      <div class="bg-green-100 p-3 rounded-full">
        <CheckCircle2 class="text-green-600 w-8 h-8" />
      </div>
      <div>
        <h2 class="text-2xl font-bold text-green-800">Success!</h2>
        <p class="text-green-600">Records have been successfully created and linked in Zoho CRM.</p>
      </div>
    </div>

    <div class="space-y-4">
      <div class="flex items-center justify-between p-4 bg-white rounded-xl border border-green-200">
        <span class="font-medium text-gray-700">Account Created</span>
        <a :href="store.result.account_url" target="_blank" class="flex items-center gap-1 text-zoho-blue hover:underline font-semibold">
          View Account <ExternalLink class="w-4 h-4" />
        </a>
      </div>
      <div class="flex items-center justify-between p-4 bg-white rounded-xl border border-green-200">
        <span class="font-medium text-gray-700">Deal Linked</span>
        <a :href="store.result.deal_url" target="_blank" class="flex items-center gap-1 text-zoho-blue hover:underline font-semibold">
          View Deal <ExternalLink class="w-4 h-4" />
        </a>
      </div>
    </div>

    <button 
      @click="store.reset"
      class="mt-8 flex items-center justify-center gap-2 text-gray-500 hover:text-zoho-dark transition-colors w-full py-2 border-t border-green-100 pt-6"
    >
      <RefreshCw class="w-4 h-4" />
      Create Another Record
    </button>
  </div>
</template>
