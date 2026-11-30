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
    project: 'github/portofolio',
  },
  collections: {
    blog: collection({
      label: 'Portofolio',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Judul Portofolio' } }),
        publishedAt: fields.date({
          label: 'Tanggal Proyek',
          defaultValue: { kind: 'today' },
        }),
        updatedAt: fields.date({
          label: 'Tanggal Update (Opsional)',
          validation: { isRequired: false },
        }),
        author: fields.text({
          label: 'Pembuat / Klien',
          defaultValue: 'Andre Wahyu',
        }),
        summary: fields.text({
          label: 'Ringkasan Proyek / Meta Description',
          multiline: true,
        }),
        image: fields.text({
          label: 'URL Gambar Cover Proyek',
        }),
        content: fields.mdx({
          label: 'Detail & Dokumentasi Portofolio',
          options: {
            image: {
              directory: 'public/portofolio',
              publicPath: '/portofolio/',
            },
          },
        }),
      },
    }),
  },
});
