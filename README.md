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
```
$ yarn start --locale ms-MY  # start the local Bahasa Malaysia site
```

The language menu in the site header links to all three locales. The Malay homepage, navigation, integration guides and API reference pages are localized. API syntax, parameter identifiers and example payloads retain their original values.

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
│   ├── zh-TW              # Traditional Chinese docs and UI translations
│   └── ms-MY              # Bahasa Malaysia docs and UI translations
├── sidebars.js   # sort and organize side category
│ 
├── docusaurus.config.js  # basic configs, including logo, path, and navbar, etc
```

### Build

```shell
yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Deployment

Ensure you have set the `GIT_USER` environment variable before trying to deploy.

```shell
yarn deploy
```
