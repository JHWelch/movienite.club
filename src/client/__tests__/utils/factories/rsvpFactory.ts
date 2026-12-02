import { RsvpDto } from '@shared/dtos'
import Factory from '@client/__tests__/utils/factories/factory'

export default class RsvpFactory extends Factory<RsvpDto> {
  protected state: RsvpDto = {
    id: 'rsvp1',
    event: '2023-01-01',
    date: '2023-01-01',
    name: 'Test User',
    email: 'test@example.com',
  }

  public forNumber (num: number): this {
    const day = num.toString().padStart(2, '0')

    this.state = {
      id: `rsvp${num}`,
      event: `2023-01-${day}`,
      date: `2023-01-${day}`,
      name: `Test User ${num}`,
      email: `test${num}@example.com`,
    }

    return this
  }
}
