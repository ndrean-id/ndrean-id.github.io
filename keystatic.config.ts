import { config, fields, collection, singleton, component } from '@keystatic/core';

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
  singletons: {
    profile: singleton({
      label: '1. Profil & Bio',
      path: 'src/data/content/profile',
      format: 'json',
      schema: {
        name: fields.text({ label: 'Nama Lengkap', defaultValue: 'Andre Wahyu - ndrean-id' }),
        initials: fields.text({ label: 'Inisial (Untuk Avatar Fallback)', defaultValue: 'AW' }),
        avatarUrl: fields.image({
          label: 'Foto Profil (Upload File)',
          description: 'Upload foto profil kamu langsung dari komputer (Otomatis dikonversi ke WebP ringan)',
          directory: 'public/images',
          publicPath: '/images/',
        }),
        location: fields.text({ label: 'Lokasi (misal: Indonesia / Jakarta)', defaultValue: 'Indonesia' }),
        locationLink: fields.text({ label: 'Link Google Maps Lokasi', defaultValue: 'https://www.google.com/maps' }),
        description: fields.text({ label: 'Headline / Deskripsi Singkat', multiline: true }),
        summary: fields.text({ label: 'Tentang Saya / About (Mendukung Markdown & Link)', multiline: true }),
      },
    }),
    socials: singleton({
      label: '2. Media Sosial & Dock Bawah',
      path: 'src/data/content/socials',
      format: 'json',
      schema: {
        youtube: fields.text({ label: 'URL Channel YouTube (Ditampilkan di dock)', defaultValue: 'https://youtube.com/@ndrean_id' }),
        linkedin: fields.text({ label: 'URL Profil LinkedIn (Ditampilkan di dock)', defaultValue: 'https://linkedin.com/in/ndrean-id' }),
        github: fields.text({ label: 'URL GitHub (Opsional, kosongkan jika tidak ingin ditampilkan di dock)' }),
        email: fields.text({ label: 'Alamat Email', defaultValue: 'andre@example.com' }),
        tel: fields.text({ label: 'Nomor WhatsApp / Telepon (Opsional)' }),
      },
    }),
    sections: singleton({
      label: '3. Pengaturan Bagian Beranda',
      path: 'src/data/content/sections',
      format: 'json',
      schema: {
        aboutHeading: fields.text({ label: 'Judul Bagian About', defaultValue: 'About' }),
        workHeading: fields.text({ label: 'Judul Bagian Work Experience', defaultValue: 'Work Experience' }),
        workEnabled: fields.checkbox({ label: 'Tampilkan Bagian Work Experience', defaultValue: true }),
        educationHeading: fields.text({ label: 'Judul Bagian Education', defaultValue: 'Education' }),
        educationEnabled: fields.checkbox({ label: 'Tampilkan Bagian Education', defaultValue: true }),
        skillsHeading: fields.text({ label: 'Judul Bagian Skills', defaultValue: 'Skills' }),
        skillsEnabled: fields.checkbox({ label: 'Tampilkan Bagian Skills', defaultValue: true }),
        projectsLabel: fields.text({ label: 'Badge Label Proyek', defaultValue: 'My Projects' }),
        projectsHeading: fields.text({ label: 'Judul Bagian Proyek', defaultValue: 'Check out my latest work' }),
        projectsText: fields.text({
          label: 'Deskripsi Bagian Proyek',
          multiline: true,
          defaultValue: "I've worked on a variety of projects, from simple websites to complex web applications. Here are a few of my favorites.",
        }),
        projectsEnabled: fields.checkbox({ label: 'Tampilkan Bagian Proyek', defaultValue: true }),
        contactHeading: fields.text({ label: 'Judul Bagian Kontak', defaultValue: 'Get in Touch' }),
        contactText: fields.text({
          label: 'Deskripsi Bagian Kontak',
          multiline: true,
          defaultValue: "Want to chat? Just shoot me an email or connect on LinkedIn and I'll respond whenever I can.",
        }),
        contactEnabled: fields.checkbox({ label: 'Tampilkan Bagian Kontak', defaultValue: true }),
      },
    }),
    work: singleton({
      label: '4. Pengalaman Kerja (Karier)',
      path: 'src/data/content/work',
      format: 'json',
      schema: {
        items: fields.array(
          fields.object({
            company: fields.text({ label: 'Perusahaan / Organisasi' }),
            title: fields.text({ label: 'Jabatan / Posisi' }),
            href: fields.text({ label: 'Link Website Perusahaan' }),
            location: fields.text({ label: 'Lokasi (misal: Jakarta / Remote)' }),
            start: fields.text({ label: 'Waktu Mulai (misal: Jan 2023)' }),
            end: fields.text({ label: 'Waktu Selesai (Kosongkan jika masih aktif / Present)' }),
            description: fields.text({ label: 'Deskripsi Pekerjaan & Pencapaian', multiline: true }),
            logoUrl: fields.text({ label: 'URL Logo Perusahaan (Opsional)' }),
            badges: fields.array(fields.text({ label: 'Badge' }), {
              itemLabel: props => props.value,
              label: 'Badges (misal: Founder, Lead)',
            }),
          }),
          {
            itemLabel: props =>
              props.fields.company.value
                ? `${props.fields.company.value} - ${props.fields.title.value}`
                : 'Pekerjaan',
            label: 'Daftar Pengalaman Kerja',
          }
        ),
      },
    }),
    education: singleton({
      label: '5. Riwayat Pendidikan',
      path: 'src/data/content/education',
      format: 'json',
      schema: {
        items: fields.array(
          fields.object({
            school: fields.text({ label: 'Nama Sekolah / Universitas / Kursus' }),
            degree: fields.text({ label: 'Gelar / Jurusan' }),
            href: fields.text({ label: 'Link Website' }),
            start: fields.text({ label: 'Tahun Mulai' }),
            end: fields.text({ label: 'Tahun Selesai' }),
            logoUrl: fields.text({ label: 'URL Logo (Opsional)' }),
          }),
          {
            itemLabel: props =>
              props.fields.school.value
                ? `${props.fields.school.value} - ${props.fields.degree.value}`
                : 'Pendidikan',
            label: 'Daftar Riwayat Pendidikan',
          }
        ),
      },
    }),
    skills: singleton({
      label: '6. Keahlian & Teknologi',
      path: 'src/data/content/skills',
      format: 'json',
      schema: {
        items: fields.array(fields.text({ label: 'Nama Skill / Tools' }), {
          itemLabel: props => props.value || 'Skill',
          label: 'Daftar Skill (Astro, React, TypeScript, Python, Docker, dll.)',
        }),
      },
    }),
    projects: singleton({
      label: '7. Proyek Unggulan Beranda',
      path: 'src/data/content/projects',
      format: 'json',
      schema: {
        items: fields.array(
          fields.object({
            title: fields.text({ label: 'Judul Proyek' }),
            description: fields.text({ label: 'Deskripsi Proyek', multiline: true }),
            dates: fields.text({ label: 'Waktu Pengerjaan (misal: 2024)' }),
            websiteUrl: fields.text({ label: 'URL Demo / Live Website' }),
            sourceUrl: fields.text({ label: 'URL GitHub / Source Code (Opsional)' }),
            image: fields.image({
              label: 'Foto Cover Proyek (Upload File)',
              description: 'Upload gambar cover proyek (Otomatis auto-crop 16:9 & convert ke WebP ringan)',
              directory: 'public/images/projects',
              publicPath: '/images/projects/',
            }),
            video: fields.text({ label: 'URL Video Demo (Opsional)' }),
            technologies: fields.array(fields.text({ label: 'Teknologi' }), {
              itemLabel: props => props.value,
              label: 'Tech Stack yang Digunakan',
            }),
            active: fields.checkbox({ label: 'Proyek Masih Aktif / Live', defaultValue: true }),
          }),
          {
            itemLabel: props => props.fields.title.value || 'Proyek',
            label: 'Daftar Proyek Unggulan',
          }
        ),
      },
    }),
  },
  collections: {
    blog: collection({
      label: 'Artikel Portofolio',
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
          components: {
            MediaContainer: component({
              preview: () => null,
              label: 'Media Container (Gambar/Video)',
              schema: {
                src: fields.text({ label: 'URL Gambar / Video' }),
                alt: fields.text({ label: 'Teks Deskripsi / Alt' }),
              },
            }),
          },
        }),
      },
    }),
  },
});
