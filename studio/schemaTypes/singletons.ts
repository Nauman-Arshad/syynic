import {defineField, defineType} from 'sanity'
import {imageField, objectList, pageIntroFields, stringList} from './fields'

/*
 * One-off documents: each exists exactly once (see SINGLETONS in
 * sanity.config.ts), so editors can change them but not create or delete them.
 */

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero', default: true},
    {name: 'sections', title: 'Sections'},
  ],
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      group: 'hero',
      options: {collapsible: false},
      fields: [
        defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string', validation: (rule) => rule.required()}),
        defineField({name: 'headline', title: 'Headline', type: 'string', validation: (rule) => rule.required()}),
        defineField({
          name: 'headlineAccent',
          title: 'Words drawn in blue',
          type: 'string',
          description: 'The last words of the headline, copied exactly, e.g. "will copy."',
          validation: (rule) =>
            rule.required().custom((accent, context) => {
              const headline = (context.parent as {headline?: string} | undefined)?.headline
              if (!accent || !headline) return true
              return headline.endsWith(accent) || 'Must match the end of the headline exactly.'
            }),
        }),
        defineField({name: 'subheadline', title: 'Subheadline', type: 'text', rows: 3, validation: (rule) => rule.required()}),
        defineField({name: 'primaryCta', title: 'Main button', type: 'string', validation: (rule) => rule.required()}),
        defineField({name: 'secondaryCta', title: 'Second button', type: 'string', validation: (rule) => rule.required()}),
        imageField({title: 'Background photo'}),
      ],
    }),
    defineField({
      name: 'heroProof',
      title: 'Track record badge',
      type: 'object',
      group: 'hero',
      description: 'The card under the hero buttons that links to /reviews.',
      fields: [
        defineField({name: 'badge', title: 'Badge', type: 'string'}),
        defineField({name: 'detail', title: 'Detail', type: 'string'}),
        defineField({name: 'link', title: 'Link text', type: 'string'}),
      ],
    }),
    stringList('heroStrip', 'Value strip', {group: 'hero', max: 3, description: 'Three short lines along the bottom of the hero.'}),
    objectList('steps', 'Process steps', 'processStep', {
      group: 'sections',
      max: 3,
      description: 'Shown on the home page and /about.',
    }),
    objectList('whyUs', 'Why us', 'reason', {group: 'sections', description: 'Shown on the home page and /about.'}),
    defineField({
      name: 'whyUsPhoto',
      title: 'Why us photo',
      type: 'object',
      group: 'sections',
      fields: [
        imageField(),
        defineField({name: 'badgeTitle', title: 'Card title', type: 'string'}),
        defineField({name: 'badgeBody', title: 'Card text', type: 'string'}),
      ],
    }),
    objectList('faqs', 'FAQs', 'faq', {group: 'sections', description: 'The first four also appear on /contact.'}),
  ],
  preview: {prepare: () => ({title: 'Home page'})},
})

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    objectList('metrics', 'Track record figures', 'stat', {
      max: 4,
      description: 'The banner under the hero shows all four; /reviews shows the 1st, 2nd, and 4th.',
    }),
    defineField({
      name: 'footerCta',
      title: 'Footer call to action',
      type: 'object',
      fields: [
        defineField({name: 'heading', title: 'Heading', type: 'string'}),
        defineField({name: 'body', title: 'Text', type: 'text', rows: 3}),
        defineField({name: 'button', title: 'Button', type: 'string'}),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page',
  type: 'document',
  fields: [
    ...pageIntroFields(),
    objectList('facts', 'Figures', 'stat', {max: 4}),
    objectList('principles', 'How we work', 'titledText'),
  ],
  preview: {prepare: () => ({title: 'About page'})},
})

export const auditPage = defineType({
  name: 'auditPage',
  title: 'AI workflow audit page',
  type: 'document',
  fields: [
    ...pageIntroFields(),
    objectList('stats', 'Figures', 'stat', {max: 4}),
    objectList('deliverables', 'What you walk away with', 'titledText'),
    objectList('steps', 'How the audit works', 'titledText', {max: 3}),
    stringList('goodFit', 'A good fit if you are'),
    objectList('faqs', 'FAQs', 'faq'),
  ],
  preview: {prepare: () => ({title: 'AI workflow audit page'})},
})

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact page',
  type: 'document',
  fields: [
    ...pageIntroFields(),
    objectList('steps', 'What happens next', 'titledText', {max: 3}),
    defineField({name: 'hours', title: 'Response time', type: 'string'}),
  ],
  preview: {prepare: () => ({title: 'Contact page'})},
})

export const projectsPage = defineType({
  name: 'projectsPage',
  title: 'Projects page',
  type: 'document',
  fields: pageIntroFields(),
  preview: {prepare: () => ({title: 'Projects page'})},
})

export const legalPage = defineType({
  name: 'legalPage',
  title: 'Legal page',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'updated',
      title: 'Last updated',
      type: 'date',
      options: {dateFormat: 'MMMM D, YYYY'},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 3, validation: (rule) => rule.required()}),
    objectList('sections', 'Sections', 'legalSection'),
  ],
  preview: {select: {title: 'title'}},
})

export const singletonTypes = [homePage, siteSettings, aboutPage, auditPage, contactPage, projectsPage, legalPage]
