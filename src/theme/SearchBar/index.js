import React, {useMemo} from 'react';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {Context} from '@docusaurus/core/lib/client/docusaurusContext';
import SearchBar from '@theme-original/SearchBar';

// Hata Malaysia (my/) and Hata Global (global/) share one docs plugin, so
// contextual search cannot tell them apart. The Algolia crawler tags every
// record with `platform`; limit results to the platform of the current page.
// Pages outside both trees (e.g. the home page) search everything.
export default function SearchBarWrapper(props) {
  const context = useDocusaurusContext();
  const {pathname} = useLocation();
  const {baseUrl, themeConfig} = context.siteConfig;

  const platform = pathname.startsWith(baseUrl)
    ? pathname.slice(baseUrl.length).match(/^(my|global)(?:\/|$)/)?.[1]
    : undefined;

  const value = useMemo(() => {
    if (!platform || !themeConfig.algolia) {
      return context;
    }
    const {algolia} = themeConfig;
    const configured = algolia.searchParameters?.facetFilters ?? [];
    const facetFilters =
      typeof configured === 'string' ? [configured] : configured;
    return {
      ...context,
      siteConfig: {
        ...context.siteConfig,
        themeConfig: {
          ...themeConfig,
          algolia: {
            ...algolia,
            searchParameters: {
              ...algolia.searchParameters,
              facetFilters: [...facetFilters, `platform:${platform}`],
            },
          },
        },
      },
    };
  }, [context, platform, themeConfig]);

  return (
    <Context.Provider value={value}>
      <SearchBar {...props} />
    </Context.Provider>
  );
}
