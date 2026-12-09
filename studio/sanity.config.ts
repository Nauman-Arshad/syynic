import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID
if (!projectId) throw new Error('Set SANITY_STUDIO_PROJECT_ID in studio/.env (see studio/README.md).')

/** Document types that exist once and are opened from the sidebar, never created or deleted. */
const SINGLETONS = new Set(['homePage', 'siteSettings', 'aboutPage', 'auditPage', 'contactPage', 'projectsPage', 'legalPage'])
const SINGLETON_ACTIONS = new Set(['publish', 'discardChanges', 'restore'])

export default defineConfig({
  name: 'default',
  title: 'Syyniq website',
  projectId,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [structureTool({structure}), visionTool()],
  schema: {
    types: schemaTypes,
    // Keep one-off pages out of the "create new" menus.
    templates: (templates) => templates.filter(({schemaType}) => !SINGLETONS.has(schemaType)),
  },
  document: {
    // One-off pages can be published or reverted, but not duplicated or deleted.
    actions: (actions, {schemaType}) =>
      SINGLETONS.has(schemaType) ? actions.filter(({action}) => action && SINGLETON_ACTIONS.has(action)) : actions,
    newDocumentOptions: (items) => items.filter(({templateId}) => !SINGLETONS.has(templateId)),
  },
})
