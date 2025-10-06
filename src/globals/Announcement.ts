import type { GlobalConfig } from 'payload'

export const Announcement: GlobalConfig = {
  slug: 'announcement',
  label: 'Announcement',
  fields: [
    {
      name: 'title',
      type: 'text',
      admin: {
        description: 'The title of the announcement.',
      },
      unique: true,
      required: true,
      localized: true,
    },
  ],
  versions: {
    drafts: {
      autosave: {
        interval: 30_000, // Autosave every 30 seconds
        showSaveDraftButton: true,
      },
      schedulePublish: true,
    },
  },
  access: {
    read: ({ req: { user } }) => {
      if (user) {
        return true
      }

      return {
        _status: {
          equals: 'published',
        },
      }
    },
    update: ({ req: { user } }) => {
      if (user) {
        return true
      }

      return false
    },
  },
  hooks: {},
  admin: {
    description: 'Announcement settings',
  },
}
