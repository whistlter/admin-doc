import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Whistler Admin',
  tagline: 'Documentation for the Whistler Admin Dashboard',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://whistler-docs.example.com',
  baseUrl: '/',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Whistler Admin Docs',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Documentation',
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
              to: '/getting-started',
            },
            {
              label: 'Architecture',
              to: '/architecture/project-structure',
            },
          ],
        },
        {
          title: 'Features',
          items: [
            {
              label: 'Authentication',
              to: '/features/authentication',
            },
            {
              label: 'Communities',
              to: '/features/communities',
            },
            {
              label: 'Users',
              to: '/features/users',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Whistler. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: [],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
