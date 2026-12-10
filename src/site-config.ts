export const siteConfig = {
  author: 'Ranak Ghosh',
  title: 'Ranak Ghosh',
  subtitle: 'DevOps & software developer',
  description: 'Personal website of Ranak Ghosh',
  image: {
    src: '/OG.png',
    alt: 'Ranak Ghosh',
  },
  // TODO: add my email address. While this is empty the mail page and every
  // mail link hide themselves.
  email: '',
  emailDisplay: '',
  location: {
    place: 'Rome, Italy',
    timeZone: 'Europe/Rome',
  },
  socialLinks: [
    {
      text: 'GitHub',
      href: 'https://github.com/Ranakghosh7',
      icon: 'i-simple-icons-github',
      header: 'i-ri-github-line',
    },
    {
      text: 'LinkedIn',
      href: 'https://www.linkedin.com/in/ranakghosh/',
      icon: 'i-simple-icons-linkedin',
    },
    // TODO: add X / Twitter once I give you the handle.
  ],
  header: {
    logo: {
      src: '/favicon.png',
      alt: 'Logo Image',
    },
    navLinks: [
      // Temporarily hidden from the header. The routes and pages still exist.
      /*
      {
        text: 'Blog',
        href: '/blog',
      },
      {
        text: 'Notes',
        href: '/blog/notes',
      },
      {
        text: 'Talks',
        href: '/blog/talks',
      },
      */
      {
        text: 'Projects',
        href: '/projects',
      },
      {
        text: 'Treks',
        href: '/treks',
      },
    ],
  },
  page: {
    blogLinks: [
      {
        text: 'Blog',
        href: '/blog',
      },
      {
        text: 'Notes',
        href: '/blog/notes',
      },
      {
        text: 'Talks',
        href: '/blog/talks',
      },
      {
        text: 'Papers',
        href: '/blog/papers',
      },
    ],
  },
  footer: {
    navLinks: [
      {
        text: 'Posts Props',
        href: '/posts-props',
      },
      {
        text: 'Markdown Style',
        href: '/md-style',
      },
    ],
  },
}

export default siteConfig
