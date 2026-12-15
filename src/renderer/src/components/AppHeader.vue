<script setup lang="ts">
import { Hammer } from '@lucide/vue'
import { APP_NAME } from '@shared/app'

const version = __APP_VERSION__
</script>

<template>
  <header class="flex h-12 shrink-0 items-center gap-2 border-b px-4">
    <Hammer class="size-5 text-primary" aria-hidden="true" />
    <h1 class="font-semibold">{{ APP_NAME }}</h1>
    <span class="text-xs text-muted-foreground">v{{ version }}</span>
    <div class="ml-auto flex items-center gap-2">
      <slot />
    </div>
  </header>
</template>
