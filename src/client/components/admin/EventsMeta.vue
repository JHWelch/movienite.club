<script setup lang="ts">
import Info from '@client/components/admin/Info.vue'

const {
  eventsCached,
  moviesPopulated,
  displayPreviousLastUpdated,
  displayNewLastUpdated,
} = defineProps<{
  eventsCached: string
  moviesPopulated: string
  displayPreviousLastUpdated: string
  displayNewLastUpdated: string
}>()

</script>

<template>
  <div class="flex w-full">
    <div class="grid w-full grid-cols-2 gap-4">
      <Info
        title="Events Cached"
        :value="eventsCached"
      />

      <Info
        title="Movies Populated"
        :value="moviesPopulated"
      />

      <Info
        title="Previous Last Updated"
        :value="displayPreviousLastUpdated"
        :style="'large'"
      />

      <Info
        title="Current Last Updated"
        :value="displayNewLastUpdated"
        :style="'large'"
      />
    </div>
  </div>
</template>
