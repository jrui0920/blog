import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Jrui Blog',
  tagline: '记录技术、折腾与思考',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://blog.jrui.fun',
  baseUrl: '/',

  organizationName: 'jrui0920',
  projectName: 'blog',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        pages: {
          routeBasePath: '/pages',
        },
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/jrui0920/blog/edit/main/',
        },
        blog: {
          routeBasePath: '/',
          showReadingTime: true,
          blogSidebarCount: 'ALL',
          blogSidebarTitle: '全部文章',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: 'https://github.com/jrui0920/blog/edit/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Jrui Blog',
      logo: {
        alt: 'Jrui Blog Logo',
        src: 'img/logo.svg',
      },
      items: [
        {to: '/', label: '文章', position: 'left', activeBaseRegex: '^/$|^/tags|^/archive'},
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: '文档笔记',
        },
        {to: '/pages/about', label: '关于', position: 'left'},
        {
          href: 'https://github.com/jrui0920/blog',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '内容',
          items: [
            {
              label: '全部文章',
              to: '/',
            },
            {
              label: '文档笔记',
              to: '/docs/intro',
            },
            {
              label: '文章归档',
              to: '/archive',
            },
          ],
        },
        {
          title: '链接',
          items: [
            {
              label: 'GitHub 仓库',
              href: 'https://github.com/jrui0920/blog',
            },
            {
              label: 'GitHub 主页',
              href: 'https://github.com/jrui0920',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Jrui. Built with Docusaurus & Cloudflare Workers.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'yaml', 'docker', 'go', 'python'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
