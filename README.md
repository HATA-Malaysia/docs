# Hata API Documentation

This website is built using [Docusaurus 2](https://docusaurus.io/), a modern static website generator.

## Installation

### Requirements
* install latest version of NodeJs (version greater than 16.14). You could install it via npm
```shell
npm install -g n
```

* install yarn. You could install it via npm
```shell
npm install --global yarn
```

```
$ yarn  # install the dependencies
```


Running the below script copies our custom JavaScript files into the installed API documentation theme, which enables sending authenticated requests to the Hata API.

It should be run on the first installation and on subsequent yarn upgrades.
```
$ chmod +x setup.sh
$ ./setup.sh
```

### Local Development
The development server runs one locale at a time. To switch languages, start it with the desired locale:
```
$ yarn start  # start the local EN site
```
```
$ yarn start --locale zh-TW  # start the local CN site
```
The language menu in the site header links to the English and Traditional Chinese locales.

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Project Structure
```shell
├── docs   # put english mdx files here
│
├── i18n  
│   ├── en
│   │   ├── docusaurus-plugin-content-docs
│   │   │   └── current.json
│   │   └── docusaurus-theme-classic
│   │       └── navbar.json
│   └── zh-TW              # Traditional Chinese docs and UI translations
├── sidebars.js   # sort and organize side category
│ 
├── docusaurus.config.js  # basic configs, including logo, path, and navbar, etc
```

### Build

```shell
yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Search

The Hata Malaysia (`/my/`) and Hata Global (`/global/`) documentation share one Algolia index. Search spans both regions; results must identify their region so that Malaysia-only and Global API behavior is not confused. The locale is filtered automatically by Docusaurus contextual search when the crawler records its `language` and `docusaurus_tag` facets.

Configure the Algolia crawler for the **published** site only. With the current GitHub Pages path, include `/docs/my/`, `/docs/global/`, `/docs/zh-TW/my/`, and `/docs/zh-TW/global/` under `https://hata-malaysia.github.io`; distinguish Malaysia and Global in the indexed result hierarchy. Both regions and both locales must be indexed into the same `indexName`. Do not crawl the API's authenticated endpoints or reuse another site's index.

Provide the new Algolia application ID, **search-only** API key, and the exact crawler index name at build time:

```shell
ALGOLIA_APP_ID=YOUR_APP_ID ALGOLIA_SEARCH_API_KEY=YOUR_SEARCH_ONLY_KEY ALGOLIA_INDEX_NAME=YOUR_INDEX_NAME yarn build
```

Set the same variables in the deployment environment. Search is omitted when any of the three values is missing; do not use an Algolia admin or crawler API key in this public frontend. The crawler must be populated and the site published before live queries and result links can be verified.

### Deployment

The `docs` repository configuration targets `https://hata-malaysia.github.io/docs/` (English) and `https://hata-malaysia.github.io/docs/zh-TW/` (Traditional Chinese). Malaysia and Global live beneath each locale at `/my/` and `/global/`; they are not separate GitHub Pages sites. GitHub Pages must be configured and published before these URLs work.

Before deploying from a renamed repository, update the local Git remote to the canonical repository URL. Old `/docs-hata/` links also need a separate redirect plan if they were previously shared; changing `baseUrl` does not redirect them.

Ensure you have set the `GIT_USER` environment variable before trying to deploy.

```shell
yarn deploy
```
