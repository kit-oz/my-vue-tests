<template>
  <div class="dropdown-menu">
    <span>{{ text }}</span>
    <button @click="select('profile')" class="dropdown-item">
      👤 Profile
    </button>
    <button @click="select('settings')" class="dropdown-item">
      ⚙️ Settings
    </button>
    <button @click="select('logout')" class="dropdown-item">
      🚪 Exit
    </button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  text: string
}>()
const emit = defineEmits<{
  select: [select: string]
  close: []
}>()

const select = (action: string) => {
  emit('select', action)
  emit('close')
}
</script>

<style scoped>
.dropdown-menu {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 8px 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  min-width: 120px;
}

.dropdown-item {
  width: 100%;
  padding: 8px 16px;
  border: none;
  background: none;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.2s;
}

.dropdown-item:hover {
  background-color: #f5f5f5;
}
</style>
