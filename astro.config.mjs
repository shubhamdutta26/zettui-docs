// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://shubhamdutta26.github.io',
  base: '/zettui-docs',
  integrations: [
    starlight({
      title: 'Zettui',
      description: 'Documentation for the local-first, Vim-style terminal notes manager.',
      logo: { light: './src/assets/zettui-light.svg', dark: './src/assets/zettui-dark.svg', alt: '' },
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'Zettui on GitHub', href: 'https://github.com/shubhamdutta26/zettui' }],
      editLink: { baseUrl: 'https://github.com/shubhamdutta26/zettui-docs/edit/main/' },
      customCss: ['./src/styles/zettui.css'],
      sidebar: [
  {
    "label": "Getting started",
    "items": [
      {
        "label": "Overview",
        "link": "/zettui-docs/"
      },
      {
        "slug": "getting-started/installation"
      },
      {
        "slug": "getting-started/quick-start"
      }
    ]
  },
  {
    "label": "User guide",
    "items": [
      {
        "slug": "guide/workspace"
      },
      {
        "slug": "guide/buffers-sessions"
      },
      {
        "slug": "guide/vim-editing"
      },
      {
        "slug": "guide/search-tags"
      },
      {
        "slug": "guide/wiki-links"
      },
      {
        "slug": "guide/research-tools"
      },
      {
        "slug": "guide/document-export"
      },
      {
        "slug": "guide/writing-analytics"
      },
      { 
        "slug": "guide/code-snippets"
      },
      { 
        "slug": "guide/math-chemistry-notation"
      }
    ]
  },
  {
    "label": "Tutorials",
    "items": [
      {
        "slug": "tutorials/first-vault"
      },
      {
        "slug": "tutorials/connected-notes"
      },
      {
        "slug": "tutorials/research-workflow"
      },
      {
        "slug": "tutorials/focused-writing"
      },
      {
        "slug": "tutorials/writing-activity"
      },
      {
        "slug": "tutorials/screenshots"
      }
    ]
  },
  {
    "label": "Reference",
    "items": [
      {
        "slug": "reference/keybindings"
      },
      {
        "slug": "reference/configuration"
      },
      {
        "slug": "reference/themes"
      },
      {
        "slug": "reference/cli"
      },
      {
        "slug": "reference/troubleshooting"
      }
    ]
  },
  {
    "label": "Project",
    "items": [
      {
        "slug": "project/changelog"
      },
      {
        "slug": "project/roadmap"
      },
      {
        "slug": "project/contributing"
      },
      {
        "slug": "project/architecture"
      },
      {
        "slug": "project/releasing"
      }
    ]
  }
],
    }),
  ],
});
