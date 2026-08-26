// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Hata API Documentation',
  tagline: '',
  url: 'https://developers.hata.io',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/hata_icon.png',

  themes: ['docusaurus-theme-openapi-docs'],

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'hata-exchange', // Usually your GitHub org/user name.
  projectName: 'docs', // Usually your repo name.
  trailingSlash: false,

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh-TW'],
    localeConfigs: {
      en: { label: 'English' },
    },
  },
  plugins: [
    [
      "docusaurus-plugin-openapi-docs",
      {
        id: "openapi",
        docsPluginId: "classic",
        config: {
          v5_market: {
            specPath: "yml-folder/v5/market.yaml",
            outputDir: "docs/api-explorer/v5/market",
            sidebarOptions: {
              groupPathsBy: "tag",
              categoryLinkSource: "tag"
            }
          },
          v5_trade: {
            specPath: "yml-folder/v5/trade.yaml",
            outputDir: "docs/api-explorer/v5/trade",
            sidebarOptions: {
              groupPathsBy: "tag",
              categoryLinkSource: "tag"
            }
          },
          v5_account: {
            specPath: "yml-folder/v5/account.yaml",
            outputDir: "docs/api-explorer/v5/account",
            sidebarOptions: {
              groupPathsBy: "tag",
              categoryLinkSource: "tag"
            }
          },
          v5_position: {
            specPath: "yml-folder/v5/position.yaml",
            outputDir: "docs/api-explorer/v5/position",
            sidebarOptions: {
              groupPathsBy: "tag",
              categoryLinkSource: "tag"
            }
          },
          v5_asset: {
            specPath: "yml-folder/v5/asset.yaml",
            outputDir: "docs/api-explorer/v5/asset",
            sidebarOptions: {
              groupPathsBy: "tag",
              categoryLinkSource: "tag"
            }
          },
          v5_user: {
            specPath: "yml-folder/v5/user.yaml",
            outputDir: "docs/api-explorer/v5/user",
            sidebarOptions: {
              groupPathsBy: "tag",
              categoryLinkSource: "tag"
            }
          },
          v5_spot_margin_uta: {
            specPath: "yml-folder/v5/spot-margin-uta.yaml",
            outputDir: "docs/api-explorer/v5/spot-margin-uta",
            sidebarOptions: {
              groupPathsBy: "tag",
              categoryLinkSource: "tag"
            }
          },
          v5_spot_margin_normal: {
            specPath: "yml-folder/v5/spot-margin-normal.yaml",
            outputDir: "docs/api-explorer/v5/spot-margin-normal",
            sidebarOptions: {
              groupPathsBy: "tag",
              categoryLinkSource: "tag"
            }
          },
        }
      }
    ],
  ],
  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          exclude: [
            'p2p/**',
            'api-explorer/v5/lt/**',
            'v5/tradfi-integration.mdx',
            'v5/lt/**',
            'v5/rfq/**',
            'v5/new-crypto-loan/fixed/**',
            'v5/otc/**',
            'v5/broker/**',
            'v5/finance/earn/byusdt/**',
            'v5/finance/advanced-earn/smart-lvg/**',
            'v5/finance/advanced-earn/websocket/smart-lvg-offer.mdx',
            'v5/finance/rwa/**',
            'v5/finance/pwm/**',
            'v5/finance/spot-x/launchpool/**',
            'v5/hata-card/**',
            'v5/alpha/**',
            'v5/abandon/earning.mdx',
          ],
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          docLayoutComponent: "@theme/DocPage",
          docItemComponent: "@theme/ApiItem" // Derived from docusaurus-theme-openapi
        },
        blog: false,
        theme: {
          customCss: [
            require.resolve('./src/css/hata.css'),
            require.resolve('./src/css/custom.css'),
          ],
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
      },
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 5,
      },
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        },
      },
      navbar: {
        title: '',
        logo: {
          alt: 'Hata Logo',
          src: 'img/hata_logo.svg',
          srcDark: 'img/hata_logo.svg',
        },
        items: [
          {
            type: 'doc',
            docId: 'v5/guide',
            position: 'left',
            label: 'V5 API',
          },
          {
            type: 'doc',
            docId: 'v3/intro',
            position: 'left',
            label: 'Tax API V3',
          },
          {
            type: 'dropdown',
            position: 'right',
            label: 'Extras',
            items: [
              {
                type: 'doc',
                docId: 'pilot-feature/pilot',
                label: 'Pilot Features',
              },
              {
                type: 'doc',
                docId: 'changelog/v5',
                label: 'Changelog',
              },
              {
                to: '/api-explorer/v5/category',
                label: 'API Explorer',
              },
              {
                to: '/faq',
                label: 'FAQ',
              },
              {
                type: 'doc',
                docId: 'v5/copytrade',
                label: 'How To Start Copy Trading',
              }
            ]
          },
          {
            type: 'dropdown',
            position: 'right',
            label: 'Institution',
            items: [
              {
                to: '/v5/smp',
                label: 'Self Match Prevention',
              },
              {
                to: '/institutional/dmm-listing/spot',
                label: 'Spot DMM Listing Integration',
              },
              {
                to: '/v5/institution/connection/mmws',
                label: 'MMWS',
              },
              {
                to: '/v5/institution/whitelist-ip',
                label: 'Get Whitelist IP',
              },
              {
                to: '/v5/institution/ip-changelog',
                label: 'Get IP Change Log',
              },
              {
                to: '/v5/sbe/sbe-basic-info',
                label: 'SBE',
              },
            ]
          },
          {
            type: 'localeDropdown',
            position: 'right',
            dropdownItemsBefore: [],
            dropdownItemsAfter: [],
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Hata',
            items: [
              {
                label: 'Website',
                href: 'https://hata.io',
              },
              {
                label: 'Help Centre',
                href: 'https://support.hata.io',
              },
              {
                label: 'News & Announcements',
                href: 'https://hata.io/en/gb/announcements',
              },
            ],
          },
        ],
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ["ruby", "csharp", "php", "http", "json", "n4js", "java"],
      },
    }),
};

module.exports = config;
