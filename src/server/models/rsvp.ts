import { DocumentData } from 'firebase-admin/firestore'

export class Rsvp {
  constructor (
    public id: string,
    public event: string,
    public name: string,
    public email: string,
  ) {}

  static fromFirebase (record: DocumentData): Rsvp {
    return new Rsvp(
      record.id,
      record.event,
      record.name,
      record.email,
    )
  }
}
