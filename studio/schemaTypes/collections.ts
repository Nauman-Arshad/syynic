import {defineArrayMember, defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {imageField, objectList, slugField, stringList} from './fields'

/*
 * Repeating content. Each list is ordered by drag and drop in the Studio, and
 * the site shows the entries in that order.
 */

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  groups: [
    {name: 'card', title: 'Card', default: true},
    {name: 'page', title: 'Service page'},
  ],
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({type: 'service'}),
    defineField({name: 'title', title: 'Title', type: 'string', group: 'card', validation: (rule) => rule.required()}),
    {...slugField('title', '/services/'), group: 'card'},
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      group: 'card',
      options: {
        list: [
          {title: 'Workflow', value: 'workflow'},
          {title: 'Bot', value: 'bot'},
          {title: 'Code', value: 'code'},
          {title: 'Rocket', value: 'rocket'},
          {title: 'Globe', value: 'globe'},
          {title: 'Smartphone', value: 'smartphone'},
          {title: 'Cloud', value: 'cloud'},
          {title: 'Refresh', value: 'refresh'},
          {title: 'Brain', value: 'brain'},
          {title: 'Atom', value: 'atom'},
          {title: 'Plug', value: 'plug'},
          {title: 'Pen', value: 'pen'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'highlighted',
      title: 'Highlight on the home page',
      type: 'boolean',
      group: 'card',
      description: 'Draws this card in pale blue with the growth chart. Turn it on for one service only.',
      initialValue: false,
    }),
    defineField({name: 'summary', title: 'Summary', type: 'text', rows: 3, group: 'card', validation: (rule) => rule.required()}),
    stringList('bullets', 'Bullet points', {group: 'card', max: 4}),
    defineField({
      name: 'eyebrow',
      title: 'Short name',
      type: 'string',
      group: 'page',
      description: 'Shown above the page title, in the footer, and in link lists.',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'headline', title: 'Headline', type: 'string', group: 'page', validation: (rule) => rule.required()}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 4, group: 'page', validation: (rule) => rule.required()}),
    imageField({group: 'page'}),
    objectList('deliverables', 'What the engagement includes', 'titledText', {group: 'page'}),
    objectList('process', 'How we get it live', 'titledText', {group: 'page', description: 'Four steps fit the layout best.'}),
    objectList('outcomes', 'Headline figures', 'stat', {group: 'page', max: 4}),
    objectList('faqs', 'FAQs', 'faq', {group: 'page'}),
  ],
  preview: {select: {title: 'title', subtitle: 'summary', media: 'image'}},
})

export const caseStudy = defineType({
  name: 'caseStudy',
  title: 'Case study',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({type: 'caseStudy'}),
    defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
    slugField('title', '/work/'),
    defineField({name: 'client', title: 'Client', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'industry', title: 'Industry', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'timeline', title: 'Timeline', type: 'string', description: 'e.g. "Sep 2024 – Jul 2026".'}),
    defineField({
      name: 'outcome',
      title: 'Outcome',
      type: 'text',
      rows: 3,
      description: 'One or two sentences on what changed. Shown on cards and as the page intro.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'result',
      title: 'Result pill',
      type: 'string',
      description: 'A short headline result shown as a pill on cards, e.g. "56%+ of new users convert to paid".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'services',
      title: 'Services used',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'service'}]})],
      description: 'The case study also appears on each of these service pages.',
    }),
    imageField(),
    defineField({name: 'challenge', title: 'The challenge', type: 'text', rows: 4, validation: (rule) => rule.required()}),
    stringList('approach', 'What we did'),
    objectList('results', 'Results', 'stat', {max: 4}),
    defineField({
      name: 'quote',
      title: 'Client quote',
      type: 'text',
      rows: 3,
      description: 'Word for word from the client. Leave empty if there is none.',
    }),
  ],
  preview: {select: {title: 'title', subtitle: 'client', media: 'image'}},
})

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({type: 'project'}),
    defineField({name: 'name', title: 'Name', type: 'string', validation: (rule) => rule.required()}),
    slugField('name', '/projects/'),
    defineField({name: 'tagline', title: 'Tagline', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {list: ['AI', 'SaaS', 'Web'], layout: 'radio', direction: 'horizontal'},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'role', title: 'Our role', type: 'string'}),
    defineField({
      name: 'stack',
      title: 'Stack',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
      description: 'Cards show the first three.',
    }),
    imageField(),
    defineField({name: 'summary', title: 'What we built', type: 'text', rows: 3, validation: (rule) => rule.required()}),
    defineField({name: 'problem', title: 'The problem', type: 'text', rows: 2, validation: (rule) => rule.required()}),
    stringList('highlights', 'Highlights'),
    defineField({
      name: 'caseStudy',
      title: 'Related case study',
      type: 'reference',
      to: [{type: 'caseStudy'}],
      description: 'Optional. Linked from the project page.',
    }),
  ],
  preview: {select: {title: 'name', subtitle: 'tagline', media: 'image'}},
})

export const industry = defineType({
  name: 'industry',
  title: 'Industry',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({type: 'industry'}),
    defineField({name: 'name', title: 'Name', type: 'string', validation: (rule) => rule.required()}),
    slugField('name', '/industries/'),
    defineField({
      name: 'icon',
      title: 'Menu icon',
      type: 'string',
      options: {
        list: [
          {title: 'Heart (healthcare)', value: 'health'},
          {title: 'Bank (finance)', value: 'finance'},
          {title: 'Plane (travel)', value: 'travel'},
          {title: 'Rocket (SaaS)', value: 'saas'},
          {title: 'Cart (eCommerce)', value: 'ecommerce'},
          {title: 'Truck (logistics)', value: 'logistics'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'headline', title: 'Headline', type: 'text', rows: 2, validation: (rule) => rule.required()}),
    defineField({name: 'intro', title: 'Intro', type: 'text', rows: 4, validation: (rule) => rule.required()}),
    stringList('pains', 'What we hear most'),
    stringList('builds', 'What we build'),
    defineField({
      name: 'caseStudy',
      title: 'Proof case study',
      type: 'reference',
      to: [{type: 'caseStudy'}],
      description: 'Optional. Shown as proof on the industry page.',
    }),
  ],
  preview: {select: {title: 'name', subtitle: 'headline'}},
})

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({type: 'testimonial'}),
    defineField({name: 'client', title: 'Client', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'project', title: 'Project', type: 'string', description: 'What the engagement covered.'}),
    defineField({
      name: 'rating',
      title: 'Stars',
      type: 'number',
      initialValue: 5,
      validation: (rule) => rule.required().integer().min(1).max(5),
    }),
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 5,
      description: 'Word for word from the review. The home page shows the first six; /reviews shows all.',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {select: {title: 'client', subtitle: 'quote'}},
})

export const collectionTypes = [service, caseStudy, project, industry, testimonial]
