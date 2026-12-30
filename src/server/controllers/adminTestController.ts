import { Request, Response } from 'express'
import FirestoreAdapter from '@server/data/firestore/firestoreAdapter'
import DiscordAdapter from '@server/data/discord/discordAdapter'
import NotionAdapter from '@server/data/notion/notionAdapter'

export default class AdminTestController {
  constructor (
    private discord: DiscordAdapter,
    private firestore: FirestoreAdapter,
    private notion: NotionAdapter,
  ) {}

  discordWebhook = async (req: Request, res: Response): Promise<void> => {
    const { eventId } = req.body
    const event = await this.firestore.getEvent(eventId)

    if (!event) {
      res.status(404).send('Event not found')

      return
    }

    this.discord.eventReminder(event)

    res.sendStatus(204)
  }

  discordPoll = async (req: Request, res: Response): Promise<void> => {
    const { eventIds } = req.body
    const events = await Promise.all(
      eventIds.map((id: string) => this.notion.getEvent(id)),
    )

    if (events.some(event => !event)) {
      res.status(404).send('Event not found')

      return
    }

    await this.discord.eventPoll(events)

    res.sendStatus(204)
  }
}
