<script setup lang="ts">
import { ref } from 'vue'
import { useZohoStore } from '../../stores/zohoStore'
import { zohoFormSchema } from '../../schemas/zohoSchema'
import { Building2, Briefcase, Send, Loader2, Globe, Phone, Tag, AlertCircle, Paperclip, UploadCloud, X } from 'lucide-vue-next'

const store = useZohoStore()

const formData = ref({
  account_name: '',
  website: '',
  phone: '',
  deal_name: '',
  deal_stage: 'Qualification' as any
})

const errors = ref<Record<string, string>>({})
const stages = ['Qualification', 'Needs Analysis', 'Proposal/Price Quote', 'Closed Won']

// File Upload State
const file = ref<File | null>(null)
const fileError = ref<string | null>(null)
const isDragging = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)

const triggerFileInput = () => {
  fileInput.value?.click()
}

const handleFileChange = (e: Event) => {
  fileError.value = null
  const target = e.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    const selectedFile = target.files[0]
    if (selectedFile.size > 10 * 1024 * 1024) {
      fileError.value = 'File size must be less than 10MB'
      return
    }
    file.value = selectedFile
  }
}

const handleDragOver = (e: DragEvent) => {
  e.preventDefault()
  isDragging.value = true
}

const handleDragLeave = () => {
  isDragging.value = false
}

const handleDrop = (e: DragEvent) => {
  e.preventDefault()
  isDragging.value = false
  fileError.value = null
  if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
    const selectedFile = e.dataTransfer.files[0]
    if (selectedFile.size > 10 * 1024 * 1024) {
      fileError.value = 'File size must be less than 10MB'
      return
    }
    file.value = selectedFile
  }
}

const removeFile = () => {
  file.value = null
  fileError.value = null
}

const handleSubmit = async () => {
  errors.value = {}
  
  const result = zohoFormSchema.safeParse(formData.value)
  
  if (!result.success) {
    result.error.issues.forEach((issue) => {
      const field = issue.path[0] as string
      errors.value[field] = issue.message
    })
    return
  }

  await store.submitForm(result.data, file.value)
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 flex items-center justify-center p-4 md:p-8">
    <div class="w-full max-w-4xl bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-white/20 overflow-hidden flex flex-col md:flex-row min-h-[600px]">
      
      <!-- Left side: Decorative/Info -->
      <div class="md:w-1/3 bg-gradient-to-br from-zoho-dark to-slate-800 p-10 text-white flex flex-col justify-between relative overflow-hidden">
        <div class="relative z-10">
          <div class="w-12 h-12 bg-zoho-blue rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-zoho-blue/20">
            <Building2 class="text-white w-6 h-6" />
          </div>
          <h1 class="text-3xl font-bold leading-tight uppercase tracking-widest text-zoho-blue">Zoho</h1>
          <h2 class="text-4xl font-extrabold mt-1">Integrator</h2>
          <p class="mt-6 text-slate-300 text-sm leading-relaxed">
            Synchronize your business data with Zoho CRM in real-time. Create accounts and link deals with a single action.
          </p>
        </div>

        <div class="relative z-10 mt-12 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
          <div class="flex items-center gap-3 mb-2">
            <div class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">System Status</span>
          </div>
          <p class="text-sm font-medium">Zoho API V2 connected</p>
        </div>

        <!-- Abstract background elements -->
        <div class="absolute -right-20 -top-20 w-64 h-64 bg-zoho-blue/20 rounded-full blur-3xl"></div>
        <div class="absolute -left-20 -bottom-20 w-64 h-64 bg-slate-500/10 rounded-full blur-3xl"></div>
      </div>

      <!-- Right side: Form -->
      <div class="md:w-2/3 p-10 md:p-14 bg-white/40">
        <form @submit.prevent="handleSubmit" class="space-y-12" novalidate>
          
          <!-- Company Section -->
          <div class="space-y-8">
            <div class="flex items-center justify-between">
              <h3 class="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Section 01 — Company</h3>
              <div class="h-px flex-1 ml-6 bg-slate-100"></div>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="group relative">
                <input v-model="formData.account_name" type="text"
                  class="peer w-full bg-transparent border-b-2 py-3 outline-none transition-all placeholder-transparent"
                  :class="errors.account_name ? 'border-red-400' : 'border-slate-200 focus:border-zoho-blue'"
                  placeholder="Company Name" id="account_name" />
                <label for="account_name" class="absolute left-0 -top-3.5 text-slate-400 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 font-semibold uppercase tracking-wider"
                  :class="errors.account_name ? 'text-red-400' : 'peer-focus:text-zoho-blue'">Company Name</label>
                <div v-if="errors.account_name" class="absolute left-0 -bottom-5 text-[10px] text-red-500 font-bold uppercase tracking-tight flex items-center gap-1">
                  <AlertCircle class="w-3 h-3" /> {{ errors.account_name }}
                </div>
                <Building2 class="absolute right-0 top-3 w-4 h-4 text-slate-300 group-focus-within:text-zoho-blue transition-colors" />
              </div>

              <div class="group relative">
                <input v-model="formData.website" type="url"
                  class="peer w-full bg-transparent border-b-2 py-3 outline-none transition-all placeholder-transparent"
                  :class="errors.website ? 'border-red-400' : 'border-slate-200 focus:border-zoho-blue'"
                  placeholder="Website" id="website" />
                <label for="website" class="absolute left-0 -top-3.5 text-slate-400 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 font-semibold uppercase tracking-wider"
                  :class="errors.website ? 'text-red-400' : 'peer-focus:text-zoho-blue'">Website</label>
                <div v-if="errors.website" class="absolute left-0 -bottom-5 text-[10px] text-red-500 font-bold uppercase tracking-tight flex items-center gap-1">
                  <AlertCircle class="w-3 h-3" /> {{ errors.website }}
                </div>
                <Globe class="absolute right-0 top-3 w-4 h-4 text-slate-300 group-focus-within:text-zoho-blue transition-colors" />
              </div>

              <div class="group relative md:col-span-2">
                <input v-model="formData.phone" type="tel"
                  class="peer w-full bg-transparent border-b-2 py-3 outline-none transition-all placeholder-transparent"
                  :class="errors.phone ? 'border-red-400' : 'border-slate-200 focus:border-zoho-blue'"
                  placeholder="Phone Number" id="phone" />
                <label for="phone" class="absolute left-0 -top-3.5 text-slate-400 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 font-semibold uppercase tracking-wider"
                  :class="errors.phone ? 'text-red-400' : 'peer-focus:text-zoho-blue'">Phone Number</label>
                <div v-if="errors.phone" class="absolute left-0 -bottom-5 text-[10px] text-red-500 font-bold uppercase tracking-tight flex items-center gap-1">
                  <AlertCircle class="w-3 h-3" /> {{ errors.phone }}
                </div>
                <Phone class="absolute right-0 top-3 w-4 h-4 text-slate-300 group-focus-within:text-zoho-blue transition-colors" />
              </div>
            </div>
          </div>

          <!-- Deal Section -->
          <div class="space-y-8">
            <div class="flex items-center justify-between">
              <h3 class="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Section 02 — Opportunity</h3>
              <div class="h-px flex-1 ml-6 bg-slate-100"></div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="group relative">
                <input v-model="formData.deal_name" type="text"
                  class="peer w-full bg-transparent border-b-2 py-3 outline-none transition-all placeholder-transparent"
                  :class="errors.deal_name ? 'border-red-400' : 'border-slate-200 focus:border-zoho-blue'"
                  placeholder="Deal Name" id="deal_name" />
                <label for="deal_name" class="absolute left-0 -top-3.5 text-slate-400 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 font-semibold uppercase tracking-wider"
                  :class="errors.deal_name ? 'text-red-400' : 'peer-focus:text-zoho-blue'">Deal Name</label>
                <div v-if="errors.deal_name" class="absolute left-0 -bottom-5 text-[10px] text-red-500 font-bold uppercase tracking-tight flex items-center gap-1">
                  <AlertCircle class="w-3 h-3" /> {{ errors.deal_name }}
                </div>
                <Briefcase class="absolute right-0 top-3 w-4 h-4 text-slate-300 group-focus-within:text-zoho-blue transition-colors" />
              </div>

              <div class="group relative">
                <select v-model="formData.deal_stage"
                  class="w-full bg-transparent border-b-2 py-3 outline-none transition-all appearance-none font-semibold text-slate-700"
                  :class="errors.deal_stage ? 'border-red-400' : 'border-slate-200 focus:border-zoho-blue'">
                  <option v-for="stage in stages" :key="stage" :value="stage">{{ stage }}</option>
                </select>
                <label class="absolute left-0 -top-3.5 text-zoho-blue text-xs font-semibold uppercase tracking-wider"
                  :class="errors.deal_stage ? 'text-red-400' : ''">Pipeline Stage</label>
                <div v-if="errors.deal_stage" class="absolute left-0 -bottom-5 text-[10px] text-red-500 font-bold uppercase tracking-tight flex items-center gap-1">
                  <AlertCircle class="w-3 h-3" /> {{ errors.deal_stage }}
                </div>
                <Tag class="absolute right-0 top-3 w-4 h-4 text-slate-300 pointer-events-none" />
              </div>
            </div>
          </div>

          <!-- Attachment Section -->
          <div class="space-y-8">
            <div class="flex items-center justify-between">
              <h3 class="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Section 03 — Attachment</h3>
              <div class="h-px flex-1 ml-6 bg-slate-100"></div>
            </div>

            <div 
              @dragover="handleDragOver"
              @dragleave="handleDragLeave"
              @drop="handleDrop"
              class="relative border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center min-h-[160px] group/upload"
              :class="[
                isDragging ? 'border-zoho-blue bg-zoho-blue/5' : 'border-slate-200 hover:border-zoho-blue hover:bg-slate-50/50',
                fileError ? 'border-red-400 bg-red-50/20' : ''
              ]"
              @click="triggerFileInput"
            >
              <input 
                type="file" 
                ref="fileInput" 
                class="hidden" 
                @change="handleFileChange"
              />
              
              <template v-if="!file">
                <UploadCloud 
                  class="w-10 h-10 mb-3 text-slate-400 group-hover/upload:text-zoho-blue transition-colors animate-pulse" 
                />
                <p class="text-sm font-semibold text-slate-700">
                  Drag and drop your file here, or <span class="text-zoho-blue hover:underline font-semibold">browse</span>
                </p>
                <p class="text-xs text-slate-400 mt-1">
                  Supports PDF, DOCX, XLSX, PNG, JPG up to 10MB
                </p>
              </template>
              
              <template v-else>
                <div class="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100 max-w-md w-full relative group">
                  <div class="w-10 h-10 bg-zoho-blue/10 text-zoho-blue rounded-lg flex items-center justify-center flex-shrink-0">
                    <Paperclip class="w-5 h-5" />
                  </div>
                  <div class="text-left min-w-0 flex-1">
                    <p class="text-sm font-bold text-slate-800 truncate font-sans">{{ file.name }}</p>
                    <p class="text-xs text-slate-500 font-medium">{{ (file.size / 1024 / 1024).toFixed(2) }} MB</p>
                  </div>
                  <button 
                    type="button" 
                    @click.stop="removeFile"
                    class="w-6 h-6 rounded-full bg-slate-200 hover:bg-red-100 hover:text-red-600 flex items-center justify-center text-slate-500 transition-colors"
                  >
                    <X class="w-3 h-3" />
                  </button>
                </div>
              </template>

              <div v-if="fileError" class="absolute left-0 -bottom-6 text-[10px] text-red-500 font-bold uppercase tracking-tight flex items-center gap-1">
                <AlertCircle class="w-3 h-3" /> {{ fileError }}
              </div>
            </div>
          </div>

          <!-- Footer/Submit -->
          <div class="pt-6 flex flex-col gap-4">
            <button type="submit" :disabled="store.isLoading"
              class="group w-full h-16 bg-zoho-blue hover:bg-zoho-blue/90 text-white rounded-2xl shadow-xl shadow-zoho-blue/20 flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-50 disabled:hover:translate-y-0">
              <template v-if="store.isLoading">
                <Loader2 class="w-6 h-6 animate-spin" />
                <span class="text-lg font-bold tracking-wide">Syncing with Zoho...</span>
              </template>
              <template v-else>
                <span class="text-lg font-bold tracking-wide">PROCEED INTEGRATION</span>
                <Send class="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </template>
            </button>
            <p v-if="store.error" class="text-center text-red-500 text-sm font-semibold animate-pulse mt-2">{{ store.error }}</p>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Custom transitions for the floating labels */
input:focus ~ label,
input:not(:placeholder-shown) ~ label {
  @apply -top-3.5 text-xs;
}

/* Glassmorphism focus rings */
input:focus {
  box-shadow: 0 4px 0 -2px var(--color-zoho-blue);
}
</style>
