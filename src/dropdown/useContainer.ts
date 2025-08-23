import { onBeforeUnmount, onMounted, ref } from 'vue'

export function useContainer() {
  const container = ref<HTMLElement | null>(null)

  function createContainer() {
    container.value = document.createElement('div')
    container.value.className = 'dropdown-wrapper'
    container.value.style.position = 'fixed'
    container.value.style.left = '0'
    container.value.style.top = '0'
    document.body.appendChild(container.value)
  }

  function removeContainer() {
    if (!container.value)
      return
    document.body.removeChild(container.value)
    container.value = null
  }

  onMounted(() => createContainer())
  onBeforeUnmount(() => removeContainer())

  return container
}
