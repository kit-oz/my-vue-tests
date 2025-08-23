<template>
  <div>
    <input v-model="menu.text" />

  <button v-dropdown>
    Menu
  </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import UserMenu from './UserMenu.vue'
import { useDropdown } from './dropdown/useDropdown';

const menu = ref({
  text: ''
})

const { vDropdown } = useDropdown(UserMenu, menu)
</script>
