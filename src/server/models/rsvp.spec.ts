import { describe, expect, it } from 'vitest'
import { Rsvp } from './rsvp'
import { timestampFromString } from '@server/data/dateUtils'
import { DateTime } from 'luxon'

describe('fromFirebase', () => {
  it('should convert Firebase data to RSVP model', () => {
    const rsvp = Rsvp.fromFirebase({
      id: 'abc123',
      event: '2026-10-23',
      name: 'John Doe',
      email: 'john@example.com',
      date: timestampFromString('2026-10-23'),
    })

    expect(rsvp).toEqual({
      id: 'abc123',
      event: '2026-10-23',
      name: 'John Doe',
      email: 'john@example.com',
      date: DateTime.fromSQL('2026-10-23'),
    })
  })
})
