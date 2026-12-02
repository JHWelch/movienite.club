import { describe, expect, it } from 'vitest'
import { Rsvp } from '@server/models/rsvp'
import { timestampFromString } from '@server/data/dateUtils'
import { DateTime } from 'luxon'

describe('fromFirebase', () => {
  it('should convert Firebase data to RSVP model', () => {
    const rsvp = Rsvp.fromFirebase({
      id: 'abc123',
      event: '2026-10-23',
      date: timestampFromString('2026-10-23'),
      name: 'John Doe',
      email: 'john@example.com',
    })

    expect(rsvp).toEqual({
      id: 'abc123',
      event: '2026-10-23',
      date: DateTime.fromSQL('2026-10-23'),
      name: 'John Doe',
      email: 'john@example.com',
    })
  })
})

describe('toDto', () => {
  it('should convert RSVP model to DTO', () => {
    const rsvp = new Rsvp(
      'abc123',
      '2026-10-23',
      DateTime.fromSQL('2026-10-23'),
      'John Doe',
      'john@example.com',
    )

    expect(rsvp.toDto()).toEqual({
      id: 'abc123',
      event: '2026-10-23',
      date: '2026-10-23',
      name: 'John Doe',
      email: 'john@example.com',
    })
  })
})
