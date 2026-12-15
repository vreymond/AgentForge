<script setup lang="ts">
import { FileText, SlidersHorizontal } from '@lucide/vue'
import AppHeader from '@/components/AppHeader.vue'
import EmptyState from '@/components/EmptyState.vue'
import ThemeSwitch from '@/components/ThemeSwitch.vue'
import WorkspacePanel from '@/components/WorkspacePanel.vue'
</script>

<template>
  <div class="flex h-full flex-col">
    <AppHeader>
      <ThemeSwitch />
    </AppHeader>
    <main
      class="grid min-h-0 flex-1 divide-y overflow-y-auto lg:grid-cols-2 lg:divide-x lg:divide-y-0 lg:overflow-hidden"
    >
      <WorkspacePanel title="Agent configuration">
        <EmptyState
          :icon="SlidersHorizontal"
          title="No settings available yet"
          description="The settings of your Claude Code agent will appear here."
        />
      </WorkspacePanel>
      <WorkspacePanel title="File preview" class="bg-card">
        <EmptyState
          :icon="FileText"
          title="Nothing to preview yet"
          description="The generated Markdown file will appear here."
        />
      </WorkspacePanel>
    </main>
  </div>
</template>
