import type { Component, Directive, MaybeRef } from 'vue'

import { h, nextTick, ref, render, toValue } from 'vue'

import DropdownInstance from './DropdownInstance.vue'
import { useContainer } from './useContainer'

export function useDropdown(
  component: MaybeRef<Component>,
  props?: MaybeRef<Record<string, unknown>>,
) {
  const isOpen = ref(false)
  const container = useContainer()
  const trigger = ref<HTMLElement | null>(null)
  const dropdown = ref<HTMLElement | null>(null)

  function removeDropdown() {
    if (dropdown.value) {
      render(null, dropdown.value)
      container.value?.removeChild(dropdown.value)
      dropdown.value = null
    }
  }

  function createDropdown() {
    const _component = toValue(component)
    if (!container.value || !trigger.value || !_component)
      return

    dropdown.value = document.createElement('div')
    container.value.appendChild(dropdown.value)

    const vnode = h(DropdownInstance, {
      targetEl: trigger.value,
      onClose: close,
    }, () => [
      h(_component, toValue(props)),
    ])

    render(vnode, dropdown.value)
  }

  function open() {
    isOpen.value = true
    nextTick(createDropdown)
  }

  function close() {
    isOpen.value = false
    removeDropdown()
  }

  function toggle() {
    return isOpen.value ? close() : open()
  }

  function handleClickOutside(event: MouseEvent) {
    if (
      trigger.value
      && !trigger.value.contains(event.target as Node)
      && dropdown.value
      && !dropdown.value.contains(event.target as Node)
    ) {
      close()
    }
  }

  function handleEscape(event: KeyboardEvent) {
    if (event.key === 'Escape')
      close()
  }

  const vDropdown: Directive = {
    mounted(el) {
      trigger.value = el
      el.addEventListener('click', toggle)

      document.addEventListener('click', handleClickOutside)
      document.addEventListener('keydown', handleEscape)
    },

    unmounted(el) {
      document.removeEventListener('click', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
      removeDropdown()

      el.removeEventListener('click', el.__dropdown__.toggle)
      el.__dropdown__.close()
      delete el.__dropdown__
    },
  }

  return {
    vDropdown,
    isOpen,
    open,
    toggle,
    close,
    triggerElement: trigger,
  }
}
