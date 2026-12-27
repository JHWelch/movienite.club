<script lang="ts" setup>
import { notifications } from '@client/state/notificationState'
import { ref } from 'vue'
import Button from '@components/buttons/Button.vue'

const eventIds = ref<string>('')

const props = defineProps<{
  password: string
}>()

const submit = async () => {
  const response = await fetch('/api/admin/discord/poll', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      authorization: props.password,
    },
    body: JSON.stringify({
      eventIds: eventIds.value.split(','),
    }),
  })

  if (!response.ok) {
    const data = await response.json()
    notifications.error(data.message || 'Error testing webhook')
  } else {
    notifications.success('Webhook test sent successfully')
  }
}

</script>
<template>
  <form
    class="flex flex-col items-center space-y-2"
    @submit.prevent="submit"
  >
    <h2 class="font-semibold">
      Test Webhook
    </h2>

    <input
      v-model="eventIds"
      type="text"
      placeholder="Event ids"
      class="w-full p-2 border-2 border-black rounded-md"
    >

    <Button
      type="submit"
      class="min-w-full"
      size="small"
    >
      Test Poll Webhook
    </Button>
  </form>
</template>
