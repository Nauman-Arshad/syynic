import type {StructureBuilder, StructureResolver} from 'sanity/structure'
import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'

/** A sidebar entry that opens one fixed document instead of a list. */
const single = (S: StructureBuilder, id: string, title: string, schemaType = id) =>
  S.listItem()
    .id(id)
    .title(title)
    .child(S.document().schemaType(schemaType).documentId(id).title(title))

/*
 * The Studio sidebar: page copy first, then the drag-to-reorder lists.
 * The site shows each list in the order set here.
 */
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Website')
    .items([
      single(S, 'homePage', 'Home page'),
      S.listItem()
        .id('pages')
        .title('Other pages')
        .child(
          S.list()
            .title('Other pages')
            .items([
              single(S, 'aboutPage', 'About'),
              single(S, 'auditPage', 'AI workflow audit'),
              single(S, 'contactPage', 'Contact'),
              single(S, 'projectsPage', 'Projects (intro)'),
              single(S, 'terms', 'Terms of Service', 'legalPage'),
              single(S, 'privacy', 'Privacy Policy', 'legalPage'),
            ]),
        ),
      single(S, 'siteSettings', 'Site settings'),
      S.divider(),
      orderableDocumentListDeskItem({type: 'service', title: 'Services', S, context}),
      orderableDocumentListDeskItem({type: 'caseStudy', title: 'Case studies', S, context}),
      orderableDocumentListDeskItem({type: 'project', title: 'Projects', S, context}),
      orderableDocumentListDeskItem({type: 'industry', title: 'Industries', S, context}),
      orderableDocumentListDeskItem({type: 'testimonial', title: 'Testimonials', S, context}),
    ])
