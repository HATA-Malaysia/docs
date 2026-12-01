// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');
const algoliaAppId = process.env.ALGOLIA_APP_ID;
const algoliaSearchApiKey = process.env.ALGOLIA_SEARCH_API_KEY;
const algoliaIndexName = process.env.ALGOLIA_INDEX_NAME;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Hata API Documentation',
  tagline: '',
  url: 'https://hata-malaysia.github.io',
  baseUrl: '/docs/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/hata_icon.png',

  themes: ['docusaurus-theme-openapi-docs'],

  // Plain <meta> for Algolia domain verification (same output as top-level
  // headTags in Docusaurus 3; themeConfig.metadata adds data-rh and fails).
  plugins: [
    () => ({
      name: 'algolia-site-verification',
      injectHtmlTags: () => ({
        headTags: [
          {
            tagName: 'meta',
            attributes: {
              name: 'algolia-site-verification',
              content: 'A9AB12977E14F77D',
            },
          },
        ],
      }),
    }),
  ],

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'HATA-Malaysia', // Usually your GitHub org/user name.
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
//   plugins: [
//     [
//       "docusaurus-plugin-openapi-docs",
//       {
//         id: "openapi",
//         docsPluginId: "classic",
//         config: {
//           v5_market: {
//             specPath: "yml-folder/v5/market.yaml",
//             outputDir: "docs/api-explorer/v5/market",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//           v5_trade: {
//             specPath: "yml-folder/v5/trade.yaml",
//             outputDir: "docs/api-explorer/v5/trade",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//           v5_account: {
//             specPath: "yml-folder/v5/account.yaml",
//             outputDir: "docs/api-explorer/v5/account",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//           v5_position: {
//             specPath: "yml-folder/v5/position.yaml",
//             outputDir: "docs/api-explorer/v5/position",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//           v5_asset: {
//             specPath: "yml-folder/v5/asset.yaml",
//             outputDir: "docs/api-explorer/v5/asset",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//           v5_user: {
//             specPath: "yml-folder/v5/user.yaml",
//             outputDir: "docs/api-explorer/v5/user",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//           v5_spot_margin_uta: {
//             specPath: "yml-folder/v5/spot-margin-uta.yaml",
//             outputDir: "docs/api-explorer/v5/spot-margin-uta",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//           v5_spot_margin_normal: {
//             specPath: "yml-folder/v5/spot-margin-normal.yaml",
//             outputDir: "docs/api-explorer/v5/spot-margin-normal",
//             sidebarOptions: {
//               groupPathsBy: "tag",
//               categoryLinkSource: "tag"
//             }
//           },
//         }
//       }
//     ],
//   ],
  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          // Two platforms (my / global): the leading */ makes each pattern match both trees.
          exclude: [
            '*/v5/lt/**',
            '*/v5/rfq/**',
            '*/v5/new-crypto-loan/fixed/**',
            '*/v5/broker/**',
            '*/v5/finance/earn/byusdt/**',
            '*/v5/finance/advanced-earn/smart-lvg/**',
            '*/v5/finance/advanced-earn/websocket/smart-lvg-offer.mdx',
            '*/v5/finance/rwa/**',
            '*/v5/finance/pwm/**',
            '*/v5/finance/spot-x/launchpool/**',
            '*/v5/alpha/**',
            'my/v5/market/index-components.mdx',
            'my/v5/order/spot-borrow-quota.mdx',
            'my/v5/account/borrow.mdx',
            'my/v5/account/no-convert-repay.mdx',
            'my/v5/account/repay.mdx',
            'my/v5/account/collateral-info.mdx',
            'my/v5/account/set-collateral.mdx',
            'my/v5/account/set-margin-mode.mdx',
            'my/v5/account/set-spot-hedge.mdx',
            'my/v5/account/borrow-history.mdx',
            'my/v5/account/batch-set-collateral.mdx',
            'my/v5/account/coin-greeks.mdx',
            'my/v5/account/repay-liability.mdx',
            'my/v5/account/pay-info.mdx',
            'my/v5/finance/earn/easy-onchain/coupons.mdx',
            'global/v5/account/borrow.mdx',
            'global/v5/account/no-convert-repay.mdx',
            'global/v5/account/repay.mdx',
            'global/v5/new-crypto-loan/**',
            'global/v5/crypto-loan/**',
            'global/v5/finance/advanced-earn/**',
            'global/v5/spot-margin-uta/currency-data.mdx',
            'global/v5/spot-margin-uta/fixedborrow-order-quote.mdx',
            'global/v5/spot-margin-uta/fixedborrow.mdx',
            'global/v5/spot-margin-uta/fixedborrow-renew.mdx',
            'global/v5/spot-margin-uta/fixedborrow-order-info.mdx',
            'global/v5/spot-margin-uta/fixedborrow-contract-info.mdx',
            'global/v5/spot-margin-uta/fixed-available-inventory.mdx',
            'global/v5/spot-margin-uta/flexible-available-inventory.mdx',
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
      ...(algoliaAppId && algoliaSearchApiKey && algoliaIndexName ? {
        algolia: {
          appId: algoliaAppId,
          apiKey: algoliaSearchApiKey,
          indexName: algoliaIndexName,
          contextualSearch: true,
          searchPagePath: 'search',
        },
      } : {}),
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
            docId: 'my/v5/guide',
            position: 'left',
            label: 'Hata Malaysia',
          },
          {
            type: 'doc',
            docId: 'global/v5/guide',
            position: 'left',
            label: 'Hata Global',
          },
          {
            type: 'dropdown',
            position: 'right',
            label: 'Extras',
            items: [
              {
                type: 'doc',
                docId: 'my/changelog/v5',
                label: 'Changelog (Malaysia)',
              },
              {
                type: 'doc',
                docId: 'global/changelog/v5',
                label: 'Changelog (Global)',
              },
              {
                to: '/my/faq',
                label: 'FAQ (Malaysia)',
              },
              {
                to: '/global/faq',
                label: 'FAQ (Global)',
              },
              {
                type: 'doc',
                docId: 'my/v5/copytrade',
                label: 'Copy Trading (Malaysia)',
              },
              {
                type: 'doc',
                docId: 'global/v5/copytrade',
                label: 'Copy Trading (Global)',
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
