<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{ icon: Component; title: string; description: string }>()
</script>

<template>
  <div class="m-auto flex max-w-xs flex-col items-center gap-1 text-center">
    <component :is="icon" class="mb-2 size-6 text-muted-foreground" aria-hidden="true" />
    <p class="font-medium">{{ title }}</p>
    <p class="text-muted-foreground">{{ description }}</p>
  </div>
</template>
