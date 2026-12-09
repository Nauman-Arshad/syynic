import {defineArrayMember, defineField, defineType} from 'sanity'

/*
 * Small building blocks shared by the documents: figures, titled cards, FAQs,
 * and helpers for the fields that repeat (images, string lists, page intros).
 */

export const stat = defineType({
  name: 'stat',
  title: 'Figure',
  type: 'object',
  fields: [
    defineField({
      name: 'value',
      title: 'Figure',
      type: 'string',
      description: 'The big number or word, e.g. "56%+", "2–6 wks", or "Weekly".',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'label', title: 'Label', type: 'string', validation: (rule) => rule.required()}),
  ],
  preview: {select: {title: 'value', subtitle: 'label'}},
})

export const titledText = defineType({
  name: 'titledText',
  title: 'Card',
  type: 'object',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'body', title: 'Text', type: 'text', rows: 3, validation: (rule) => rule.required()}),
  ],
  preview: {select: {title: 'title', subtitle: 'body'}},
})

export const faq = defineType({
  name: 'faq',
  title: 'Question',
  type: 'object',
  fields: [
    defineField({name: 'q', title: 'Question', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'a', title: 'Answer', type: 'text', rows: 4, validation: (rule) => rule.required()}),
  ],
  preview: {select: {title: 'q', subtitle: 'a'}},
})

export const processStep = defineType({
  name: 'processStep',
  title: 'Step',
  type: 'object',
  fields: [
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      options: {
        list: [
          {title: 'Magnifying glass', value: 'search'},
          {title: 'Code', value: 'code'},
          {title: 'Rocket', value: 'rocket'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'search',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'body', title: 'Text', type: 'text', rows: 3, validation: (rule) => rule.required()}),
  ],
  preview: {select: {title: 'title', subtitle: 'body'}},
})

export const reason = defineType({
  name: 'reason',
  title: 'Reason',
  type: 'object',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'body', title: 'Text', type: 'text', rows: 3, validation: (rule) => rule.required()}),
    defineField({
      name: 'tone',
      title: 'Card colour on /about',
      type: 'string',
      options: {
        list: [
          {title: 'White', value: 'light'},
          {title: 'Teal', value: 'teal'},
          {title: 'Navy', value: 'charcoal'},
          {title: 'Pale blue', value: 'lime'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'light',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'span',
      title: 'Card width on /about',
      type: 'string',
      options: {
        list: [
          {title: 'Wide', value: 'wide'},
          {title: 'Narrow', value: 'narrow'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'wide',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {select: {title: 'title', subtitle: 'body'}},
})

export const legalSection = defineType({
  name: 'legalSection',
  title: 'Section',
  type: 'object',
  fields: [
    defineField({name: 'heading', title: 'Heading', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'body',
      title: 'Paragraphs',
      type: 'array',
      of: [defineArrayMember({type: 'text', rows: 4})],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {select: {title: 'heading'}},
})

export const objectTypes = [stat, titledText, faq, processStep, reason, legalSection]

/* -------------------------------------------------------------- helpers */

/** A photo with alt text for screen readers. */
export const imageField = (options: {name?: string; title?: string; description?: string; group?: string} = {}) =>
  defineField({
    name: options.name ?? 'image',
    title: options.title ?? 'Photo',
    type: 'image',
    description: options.description,
    group: options.group,
    validation: (rule) => rule.required(),
    fields: [
      defineField({
        name: 'alt',
        title: 'Alt text',
        type: 'string',
        description: 'Describe the photo for people using screen readers.',
      }),
    ],
  })

/** A list of one-line entries, edited inline. */
export const stringList = (name: string, title: string, extra: {description?: string; group?: string; max?: number} = {}) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [defineArrayMember({type: 'string'})],
    description: extra.description,
    group: extra.group,
    validation: (rule) => (extra.max ? rule.max(extra.max) : rule),
  })

/** A list of one of the object types above. */
export const objectList = (
  name: string,
  title: string,
  type: 'stat' | 'titledText' | 'faq' | 'processStep' | 'reason' | 'legalSection',
  extra: {description?: string; group?: string; max?: number} = {},
) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [defineArrayMember({type})],
    description: extra.description,
    group: extra.group,
    validation: (rule) => (extra.max ? rule.max(extra.max) : rule),
  })

/** The eyebrow, headline, and intro at the top of an inner page. */
export const pageIntroFields = (group?: string) => [
  defineField({
    name: 'eyebrow',
    title: 'Eyebrow',
    type: 'string',
    description: 'The small label above the page title.',
    group,
    validation: (rule) => rule.required(),
  }),
  defineField({name: 'headline', title: 'Headline', type: 'string', group, validation: (rule) => rule.required()}),
  defineField({
    name: 'intro',
    title: 'Intro',
    type: 'text',
    rows: 3,
    description: 'Also used as the page description for search engines.',
    group,
    validation: (rule) => rule.required(),
  }),
]

/** URL slug, generated from another field. Changing it breaks existing links. */
export const slugField = (source: string, path: string) =>
  defineField({
    name: 'slug',
    title: 'URL',
    type: 'slug',
    description: `The page lives at ${path}<slug>. Changing it breaks links people already have.`,
    options: {source, maxLength: 96},
    validation: (rule) => rule.required(),
  })
