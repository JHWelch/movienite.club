/** @vitest-environment jsdom */

import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { flushPromises, mount, VueWrapper } from '@vue/test-utils'
import AdminPage from '@pages/AdminPage.vue'
import fetchMock from '@fetch-mock/vitest'
import RsvpFactory from '@client/__tests__/utils/factories/rsvpFactory'
import Rsvps from './Rsvps.vue'

let wrapper: VueWrapper

beforeEach(() => {
  fetchMock.mockGlobal().get('/api/admin/rsvps', [1,2,3].map(
    n => new RsvpFactory().forNumber(n).build(),
  ))
})

afterEach(() => {
  fetchMock.mockReset()
})

it('has expected headers', () => {
  wrapper = mount(Rsvps, {
    props: {
      password: 'test-password',
    },
  })

  const html = wrapper.html()

  expect(html).toContain('Date')
  expect(html).toContain('Name')
  expect(html).toContain('Email')
})

it('loads existing RSVPs', async () => {
  wrapper = mount(Rsvps, {
    props: {
      password: 'test-password',
    },
  })

  await flushPromises()

  expect(wrapper.html()).toContain('Test User 1')
})
