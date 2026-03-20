import { defineStore } from 'pinia'
import axios from 'axios'
import type { ZohoFormData } from '../schemas/zohoSchema'

export const useZohoStore = defineStore('zoho', {
  state: () => ({
    isLoading: false,
    error: null as string | null,
    success: false,
    result: null as any
  }),
  actions: {
    async submitForm(formData: ZohoFormData) {
      this.isLoading = true
      this.error = null
      this.success = false
      
      try {
        const response = await axios.post('http://localhost:8000/api/zoho-integration', formData)
        if (response.data.success) {
          this.success = true
          this.result = response.data.data
        } else {
          this.error = response.data.message || 'Integration failed'
        }
      } catch (err: any) {
        this.error = err.response?.data?.message || 'A network error occurred'
      } finally {
        this.isLoading = false
      }
    },
    reset() {
      this.success = false
      this.result = null
      this.error = null
    }
  }
})
