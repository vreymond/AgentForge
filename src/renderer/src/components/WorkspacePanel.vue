<script setup lang="ts">
import { useId } from 'vue'

defineProps<{ title: string }>()

const headingId = useId()
</script>

<template>
  <section :aria-labelledby="headingId" class="flex min-h-80 min-w-0 flex-col lg:min-h-0">
    <div class="flex h-11 shrink-0 items-center gap-2 border-b px-4">
      <h2 :id="headingId" class="font-medium">{{ title }}</h2>
      <div class="ml-auto flex items-center gap-2">
        <slot name="actions" />
      </div>
    </div>
    <div class="flex flex-1 flex-col p-4 lg:overflow-y-auto">
      <slot />
    </div>
  </section>
</template>
