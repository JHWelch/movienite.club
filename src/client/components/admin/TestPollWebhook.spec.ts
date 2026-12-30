/** @vitest-environment jsdom */

import { flushPromises, mount, VueWrapper } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { ComponentPublicInstance } from 'vue'
import fetchMock from '@fetch-mock/vitest'
import TestPollWebhook from '@components/admin/TestPollWebhook.vue'

let wrapper: VueWrapper<ComponentPublicInstance<typeof TestPollWebhook>>

describe('submit', () => {
  afterEach(() => {
    fetchMock.mockReset()
  })

  beforeEach(async () => {
    fetchMock.mockGlobal().route('/api/admin/discord/poll', {})

    wrapper = mount(TestPollWebhook, {
      props: {
        password: 'admin-password',
      },
    })
  })

  it('submits a webhook eventId', async () => {
    wrapper.vm.eventIds = '760c1c0b153d4391ac8f4ea29a1a828f,42e06885b1b9814c861bf56c0b8f9c23'

    wrapper.find('form').trigger('submit')
    await flushPromises()

    expect({ fetchMock }).toHavePosted('/api/admin/discord/poll', {
      body: {
        eventIds: [
          '760c1c0b153d4391ac8f4ea29a1a828f',
          '42e06885b1b9814c861bf56c0b8f9c23',
        ],
      },
      headers: {
        'Content-Type': 'application/json',
        authorization: 'admin-password',
      },
    })
  })
})
