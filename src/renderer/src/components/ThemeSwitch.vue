<script setup lang="ts">
import { Monitor, Moon, Sun } from '@lucide/vue'
import type { Component } from 'vue'
import { Button } from '@/components/ui/button'
import { useTheme, type Theme } from '@/composables/useTheme'

const { theme, setTheme } = useTheme()

const options: { value: Theme; label: string; icon: Component }[] = [
  { value: 'light', label: 'Light theme', icon: Sun },
  { value: 'dark', label: 'Dark theme', icon: Moon },
  { value: 'system', label: 'System theme', icon: Monitor }
]
</script>

<template>
  <div role="group" aria-label="Theme" class="flex gap-0.5">
    <Button
      v-for="option in options"
      :key="option.value"
      variant="ghost"
      size="icon"
      :class="theme === option.value ? 'bg-accent' : 'text-muted-foreground'"
      :aria-label="option.label"
      :aria-pressed="theme === option.value"
      :title="option.label"
      @click="setTheme(option.value)"
    >
      <component :is="option.icon" aria-hidden="true" />
    </Button>
  </div>
</template>
