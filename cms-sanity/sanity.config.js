import {defineConfig} from 'sanity'
import {deskTool} from 'sanity/desk'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemas'

const singletonTypes = new Set(['generalConfig', 'homePage'])

export default defineConfig({
  name: 'default',
  title: 'Beauty Pro CMS',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'w0j0rtuj',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [
    deskTool({
      structure: (S) =>
        S.list()
          .title('Contenido')
          .items([
            S.listItem()
              .title('Configuración General')
              .id('generalConfig')
              .child(
                S.document()
                  .schemaType('generalConfig')
                  .documentId('generalConfig')
              ),
            S.listItem()
              .title('Página Principal')
              .id('homePage')
              .child(
                S.document()
                  .schemaType('homePage')
                  .documentId('homePage')
              ),
            S.divider(),
            ...S.documentTypeListItems().filter((li) => !singletonTypes.has(li.getId()))
          ])
    }),
    visionTool()
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter((t) => !singletonTypes.has(t.schemaType))
  }
})
