import { RsvpDto } from '@shared/dtos'
import { DocumentData } from 'firebase-admin/firestore'
import { DateTime } from 'luxon'

export class Rsvp {
  constructor (
    public id: string,
    public event: string,
    public date: DateTime,
    public name: string,
    public email: string,
  ) {}

  static fromFirebase (record: DocumentData): Rsvp {
    return new Rsvp(
      record.id,
      record.event,
      DateTime.fromJSDate(record.date.toDate()),
      record.name,
      record.email,
    )
  }

  toDto (): RsvpDto {
    return {
      id: this.id,
      event: this.event,
      date: this.date.toSQLDate() ?? '-',
      name: this.name,
      email: this.email,
    }
  }
}
