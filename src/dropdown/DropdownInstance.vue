<script setup lang="ts">
import { autoUpdate, flip, hide, shift, useFloating } from '@floating-ui/vue'
import { toRefs, useTemplateRef } from 'vue'

const props = defineProps<{
  targetEl: HTMLElement
}>()

defineEmits<{
  close: []
}>()

const { targetEl } = toRefs(props)

const floatingEl = useTemplateRef('floatingEl')

const { floatingStyles } = useFloating(targetEl, floatingEl, {
  strategy: 'fixed',
  whileElementsMounted: autoUpdate,
  middleware: [
    shift(),
    flip(),
    hide(),
  ],
})
</script>

<template>
  <div
    ref="floatingEl"
    :style="floatingStyles"
  >
    <slot />
  </div>
</template>
