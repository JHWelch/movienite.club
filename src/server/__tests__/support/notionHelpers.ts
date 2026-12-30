import {
  PageObjectResponse,
  RichTextItemResponse,
} from '@notionhq/client/build/src/api-endpoints'
import { Movie } from '@server/models/movie'
import { RichText } from '@shared/dtos'
import { DateTime } from 'luxon'

export const nCheckbox = (checked: boolean): {
  type: 'checkbox'
  checkbox: boolean
  id: string
} => ({
  checkbox: checked,
  type: 'checkbox',
  id: 'mockedId',
})

export const nDate = (start: string|null): {
  type: 'date'
  date: {
    start: string
    end: null
    time_zone: null
  } | null
  id: string
} => ({
  type: 'date',
  date: start ? {
    start,
    end: null,
    time_zone: null,
  } : null,
  id: 'mockedId',
})

export const nNumber = (number: number | null): {
  type: 'number'
  number: number | null
  id: string
} => ({
  type: 'number',
  number: number,
  id: 'mockedId',
})

export const nRichText = (
  text: string | RichTextItemResponse[] | null,
): {
  type: 'rich_text'
  rich_text: Array<RichTextItemResponse>
  id: string
} => ({
  type: 'rich_text',
  rich_text: Array.isArray(text)
    ? text
    : (text ? [richTextItem(text)] : []),
  id: 'some-id',
})

export const nTitle = (title: string): {
  type: 'title'
  title: Array<RichTextItemResponse>
  id: string
} => ({
  type: 'title',
  title: [richTextItem(title)],
  id: 'some-id',
})

export const richTextItem = (text: string): RichTextItemResponse => ({
  type: 'text',
  text: {
    content: text,
    link: null,
  },
  annotations: {
    bold: false,
    italic: false,
    strikethrough: false,
    underline: false,
    code: false,
    color: 'default',
  },
  plain_text: text,
  href: null,
})

export const nUrl = (url: string | null): {
  type: 'url'
  url: string | null
  id: string
} => ({
  url,
  type: 'url',
  id: 'mockedId',
})

export const nRelation = (relation: NotionMovie[]): {
  type: 'relation'
  relation: {
    id: string
  }[]
  id: string
} => ({
  type: 'relation',
  relation: relation.map(movie => movie.toPageObjectResponse()),
  id: 'mockedId',
})

export const nLastEditedTime = (time: string): {
  type: 'last_edited_time'
  last_edited_time: string
  id: string
} => ({
  type: 'last_edited_time',
  last_edited_time: time,
  id: 'mockedId',
})

export const nFormula = (result: string | null, type: 'string' | 'date' = 'date'): {
  type: 'formula'
  formula: {
    type: 'string'
    string: string | null
  }| {
    type: 'date'
    date: {
      start: string
      end: string | null
      time_zone: null
    } | null
  }
  id: string
} => type === 'date'
  ? {
    type: 'formula',
    formula: {
      type: 'date',
      date: result ? {
        start: result,
        end: null,
        time_zone: null,
      } : null,
    },
    id: 'mockId',
  }
  : {
    type: 'formula',
    formula: { type: 'string', string: null },
    id: 'mockId',
  }

export const nMultiSelect = (options: string[]): {
  id: string
  type: 'multi_select'
  name: string
  multi_select: Array<{
    id: string
    name: string
    color: 'default' | 'gray' | 'brown' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple' | 'pink' | 'red'
  }>
} => ({
  id: 'mockedId',
  name: 'mockedName',
  type: 'multi_select',
  multi_select: options.map((option) => ({
    id: option.toLowerCase().replace(/\s+/g, '-'),
    name: option,
    color: 'default',
  })),
})

export const pageObjectResponse = (
  id: string,
  properties: PageObjectResponse['properties'],
): PageObjectResponse => ({
  id,
  properties,
  object: 'page',
  created_time: '',
  last_edited_time: '',
  archived: false,
  parent: { type: 'database_id', database_id: '' },
  icon: null,
  cover: null,
  public_url: '',
  last_edited_by: {
    id: 'string',
    object: 'user',
  },
  created_by: {
    id: 'string',
    object: 'user',
  },
  url: '',
  in_trash: false,
  is_locked: false,
  is_archived: false,
})

export type QueryBody = {
  data_source_id: string
  page_size?: number
  filter?: {
    property: string
    date?: {
      equals?: string
      on_or_after?: string
    }
    sorts?: {
      property: string
      direction: string
    }[]
  }
}

export type WithAuth<P> = P & {
  auth?: string
}

type NotionEventConstructor = {
  id: string
  theme: string
  date: string
  skipped?: boolean
  slug?: string | null
  styledTheme?: RichText[]
  movies?: NotionMovie[]
  lastEditedTime?: string
  lastEditedMovieTime?: string | null
  submittedBy?: string | null
  tags?: string[]
  hideFromHome?: boolean
}

type NotionMovieConstructor = {
  id: string
  title: string
  director?: string | null
  year?: number | null
  length?: number | null
  time?: string | null
  url?: string | null
  posterPath?: string | null
  theaterName?: string | null
  showingUrl?: string | null
  tmdbId?: number | null
}

export class NotionEvent {
  public id: string = ''
  public theme: string = ''
  public date: string = ''
  public skipped: boolean = false
  public slug: string | null = null
  public styledTheme: RichText[] = []
  public movies: NotionMovie[] = []
  public lastEditedTime: string = ''
  public lastEditedMovieTime: string | null = null
  public submittedBy: string | null = null
  public tags: string[] = []
  public hideFromHome: boolean = false

  constructor (event: NotionEventConstructor) {
    Object.keys(event).forEach((key) => {
      const typedKey = key as keyof NotionEventConstructor
      if (event[typedKey] === undefined) {
        delete event[typedKey]
      }
    })
    Object.assign(this, event)
  }

  toPageObjectResponse (): PageObjectResponse {
    return pageObjectResponse(this.id, {
      Date: nDate(this.date),
      Theme: nTitle(this.theme),
      Skipped: nCheckbox(this.skipped ?? false),
      Slug: nRichText(this.slug ?? null),
      Movies: nRelation(this.movies),
      'Styled Theme': nRichText(this.styledTheme ?? []),
      'Last edited time': nLastEditedTime(this.lastEditedTime ?? DateTime.now().toISO()),
      'Last edited movie time': nFormula(this.lastEditedMovieTime || null),
      'Submitted By': nRichText(this.submittedBy ?? null),
      Tags: nMultiSelect(this.tags ?? []),
      'Hide from Home': nCheckbox(this.hideFromHome ?? false),
    })
  }

  static demo = (
    overrides: Partial<NotionEventConstructor> = {},
  ) => new NotionEvent({
    id: 'eventId',
    theme: 'eventTheme',
    date: '2024-06-01',
    ...overrides,
  })
}

export class NotionMovie {
  public id: string = ''
  public title: string = ''
  public director: string | null = null
  public year: number | null = null
  public length: number | null = null
  public time: string | null = null
  public url: string | null = null
  public posterPath: string | null = null
  public theaterName: string | null = null
  public showingUrl: string | null = null
  public tmdbId: number | null = null

  constructor (movie: NotionMovieConstructor) {
    Object.keys(movie).forEach((key) => {
      const typedKey = key as keyof NotionMovieConstructor
      if (movie[typedKey] === undefined) {
        delete movie[typedKey]
      }
    })
    Object.assign(this, movie)
  }

  toPageObjectResponse (): PageObjectResponse {
    return pageObjectResponse(this.id, {
      Title: nTitle(this.title),
      Director: nRichText(this.director),
      Year: nNumber(this.year),
      'Length (mins)': nNumber(this.length),
      Time: nRichText(this.time),
      URL: nUrl(this.url),
      Poster: nUrl(this.posterPath),
      'Theater Name': nRichText(this.theaterName),
      'Showing URL': nUrl(this.showingUrl),
      'TMDB Id': nNumber(this.tmdbId),
    })
  }

  static demo = () => new NotionMovie({
    id: 'movieId',
    title: 'movieTitle',
    director: 'movieDirector',
    year: 2021,
    length: 120,
    time: '8:00 PM',
    url: 'movieUrl',
    posterPath: 'moviePosterPath',
    theaterName: 'movieTheaterName',
    showingUrl: 'movieShowingUrl',
    tmdbId: 123,
  })

  static fromMovie = (movie: Movie) => new NotionMovie({
    id: movie.notionId || '',
    title: movie.title,
    director: movie.director,
    year: movie.year,
    length: movie.length,
    time: movie.time,
    url: movie.url,
    posterPath: movie.posterPath,
    theaterName: movie.theaterName,
    showingUrl: movie.showingUrl,
  })
}
