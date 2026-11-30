import { config, fields, collection } from '@keystatic/core';

export default config({
  storage:
    process.env.NODE_ENV === 'production'
      ? {
          kind: 'cloud',
        }
      : {
          kind: 'local',
        },
  cloud: {
    project: 'ndrean-id/ndrean-id-github-io',
  },
  collections: {
    blog: collection({
      label: 'Blog Posts',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Judul Artikel' } }),
        publishedAt: fields.date({
          label: 'Tanggal Terbit',
          defaultValue: { kind: 'today' },
        }),
        updatedAt: fields.date({
          label: 'Tanggal Update (Opsional)',
          validation: { isRequired: false },
        }),
        author: fields.text({
          label: 'Penulis',
          defaultValue: 'Andre Wahyu',
        }),
        summary: fields.text({
          label: 'Ringkasan / Meta Description',
          multiline: true,
        }),
        image: fields.text({
          label: 'URL Gambar Cover',
        }),
        content: fields.mdx({
          label: 'Isi Konten Artikel',
          options: {
            image: {
              directory: 'public/blog',
              publicPath: '/blog/',
            },
          },
        }),
      },
    }),
  },
});
