<script setup lang="ts">
import { RsvpDto } from '@shared/dtos'
import { ref } from 'vue'

const props = defineProps<{
  password: string
}>()
const rsvps = ref<RsvpDto[]>([])

const reload = async () => {
  const response = await fetch('/api/admin/rsvps', {
    headers: {
      Authorization: props.password,
    },
  })
  rsvps.value = await response.json()
}

reload()
</script>
<template>
  <h2 class="font-semibold">
    RSVPs
  </h2>

  <table class="w-full p-2 border min-w-60">
    <thead>
      <tr>
        <th>Date</th>
        <th>Name</th>
        <th>Email</th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="rsvp in rsvps"
        :key="rsvp.id"
      >
        <td>{{ rsvp.date }}</td>
        <td>{{ rsvp.name }}</td>
        <td>{{ rsvp.email }}</td>
      </tr>
    </tbody>
  </table>
</template>
