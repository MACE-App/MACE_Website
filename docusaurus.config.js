// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'MACE',
  tagline: 'Build, customize, audit, and deploy Apple security baselines',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
    // v4 defaults to the eager Git reader, which finds no dates for the sitemap's
    // site-relative file paths, leaving <lastmod> out. The per-file reader handles them.
    experimental_vcs: 'default-v1',
  },

  // Set the production url of your site here
  url: 'https://getmace.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',
  // GitHub Pages serves /docs/page as a 301 to /docs/page/. Emitting the slash
  // keeps canonical URLs, the sitemap and internal links on the URL that is served.
  trailingSlash: true,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'mace-app', // Usually your GitHub org/user name.
  projectName: 'mace', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Ensures window.gtag always exists so blocked analytics scripts
  // (ad blockers / privacy extensions) don't crash client-side navigation.
  clientModules: [
    require.resolve('./src/gtag-fallback.js'),
    require.resolve('./src/image-lightbox.js'),
  ],

  // SEO: Structured data and favicon links
  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/img/apple-touch-icon.png',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        href: '/img/favicon-32x32.png',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        href: '/img/favicon-16x16.png',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'manifest',
        href: '/manifest.json',
      },
    },
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'MACE',
        alternateName: 'macOS Advanced Compliance Editor',
        url: 'https://getmace.com/',
        image: 'https://getmace.com/img/android-chrome-512x512.png',
        screenshot: 'https://getmace.com/img/social-card.png',
        downloadUrl: 'https://github.com/MACE-App/MACE/releases/latest',
        sameAs: ['https://github.com/MACE-App/MACE'],
        applicationCategory: 'SecurityApplication',
        operatingSystem: 'macOS',
        description: 'macOS Advanced Compliance Editor - A native macOS application for managing security compliance baselines using mSCP.',
        author: {
          '@type': 'Person',
          name: 'Cody Keats',
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      }),
    },
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'MACE',
        alternateName: 'macOS Advanced Compliance Editor',
        url: 'https://getmace.com/',
      }),
    },
  ],

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/mace-app/mace_website/edit/main/',
        },
        blog: false,
        sitemap: {
          lastmod: 'date',
          changefreq: null,
          priority: null,
          ignorePatterns: ['/404', '/404/', '/search', '/search/'],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        gtag: {
          trackingID: 'G-6QYLGHNGG5',
          anonymizeIP: true,
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // SEO: Meta tags for search engines and social media
      metadata: [
        {name: 'keywords', content: 'macOS, security, compliance, STIG, CIS, NIST, mSCP, Mac admin, configuration profiles, MDM, Apple, enterprise'},
        {name: 'author', content: 'Cody Keats'},
        {property: 'og:type', content: 'website'},
        {property: 'og:site_name', content: 'MACE'},
        {name: 'twitter:card', content: 'summary_large_image'},
        {name: 'twitter:creator', content: '@cocopuff2u'},
      ],
      announcementBar: {
        id: 'release-v1.2.4-beta-v.1.3.0-beta.5', // set by update-version.yml
        content: '🎉 MACE is here! Latest release: <a href="https://github.com/MACE-App/MACE/releases/latest">v1.2.4</a> · Latest beta: <a href="https://github.com/MACE-App/MACE/releases/tag/v.1.3.0-beta.5">v.1.3.0-beta.5</a>',
        // Light-mode colour. components.css sets the bar's colours for both themes
        // (a darker blue in dark mode), so change it there too.
        backgroundColor: '#007AFF',
        textColor: '#ffffff',
        isCloseable: true,
      },
      // Social card image for sharing (1200x630)
      image: 'img/social-card.png',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'MACE',
        logo: {
          alt: 'MACE Logo',
          src: 'img/app-icon.webp',
        },
        items: [
          {
            to: '/docs/intro',
            label: 'Getting Started',
            position: 'left',
          },
          {
            to: '/docs/compliance-editor/overview',
            label: 'Editor',
            position: 'left',
          },
          {
            to: '/docs/build/overview',
            label: 'Build',
            position: 'left',
          },
          {
            to: '/docs/audit/overview',
            label: 'Audit',
            position: 'left',
          },
          {
            to: '/docs/documentation/overview',
            label: 'Documentation',
            position: 'left',
          },
          {
            to: '/docs/baseline-compare/overview',
            label: 'Compare',
            position: 'left',
          },
          {
            type: 'dropdown',
            label: 'More',
            position: 'left',
            items: [
              {to: '/docs/custom-rules/overview', label: 'Custom Rules'},
              {to: '/docs/reference/settings', label: 'Settings'},
              {to: '/docs/beta/overview', label: 'Beta Testers'},
              {to: '/docs/whats-new', label: "What's New"},
              {to: '/docs/roadmap', label: 'Roadmap'},
              {to: '/docs/mascots', label: 'Meet the Mascots'},
              {to: '/docs/community', label: 'Community'},
            ],
          },
          {
            href: 'https://github.com/MACE-App/MACE/releases/latest',
            position: 'right',
            className: 'header-download-link',
            label: 'Download',
            'aria-label': 'Download',
          },
          {
            href: 'https://github.com/mace-app/mace',
            position: 'right',
            className: 'header-github-link',
            label: 'GitHub',
            'aria-label': 'GitHub repository',
          },
          {
            href: 'https://www.buymeacoffee.com/cocopuff2u',
            position: 'right',
            className: 'header-coffee-link',
            label: 'Buy Me a Coffee',
            'aria-label': 'Buy Me a Coffee',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentation',
            items: [
              {
                label: 'Getting Started',
                to: '/docs/intro',
              },
              {
                label: 'Compliance Editor',
                to: '/docs/compliance-editor/overview',
              },
              {
                label: 'Build',
                to: '/docs/build/overview',
              },
              {
                label: 'Audit',
                to: '/docs/audit/overview',
              },
              {
                label: 'Documentation',
                to: '/docs/documentation/overview',
              },
              {
                label: 'Baseline Compare',
                to: '/docs/baseline-compare/overview',
              },
              {
                label: 'Custom Rules',
                to: '/docs/custom-rules/overview',
              },
              {
                label: 'Settings',
                to: '/docs/reference/settings',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Community Hub',
                to: '/docs/community',
              },
              {
                label: 'Beta Testers',
                to: '/docs/beta/overview',
              },
              {
                label: 'Roadmap',
                to: '/docs/roadmap',
              },
              {
                label: 'GitHub Discussions',
                href: 'https://github.com/mace-app/mace/discussions',
              },
              {
                label: 'Report an Issue',
                href: 'https://github.com/mace-app/mace/issues',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: "What's New",
                to: '/docs/whats-new',
              },
              {
                label: 'Meet the Mascots',
                to: '/docs/mascots',
              },
              {
                label: 'MACE GitHub',
                href: 'https://github.com/mace-app/mace',
              },
              {
                label: 'MACE Download',
                href: 'https://github.com/MACE-App/MACE/releases/latest',
              },
              {
                label: 'mSCP GitHub',
                href: 'https://github.com/usnistgov/macos_security',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} MACE. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
