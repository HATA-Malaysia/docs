import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import styles from './styles.module.css';

const primaryCards = [
  {
    title: <Translate id="homepage.card.my.title">Hata Malaysia V5 APIs</Translate>,
    description: (
      <Translate id="homepage.card.my.desc">
        Build on Hata Malaysia&apos;s REST and WebSocket APIs with one consistent integration surface.
      </Translate>
    ),
    link: '/my/v5/guide',
    linkLabel: <Translate id="homepage.card.my.link">Read the guide</Translate>,
    internal: true,
    tags: [
      <Translate id="homepage.card.my.tag.1">REST + WebSocket</Translate>,
      <Translate id="homepage.card.my.tag.2">Spot Trading</Translate>,
      <Translate id="homepage.card.my.tag.3">Production-ready</Translate>,
    ],
  },
  {
    title: <Translate id="homepage.card.global.title">Hata Global V5 APIs</Translate>,
    description: (
      <Translate id="homepage.card.global.desc">
        Build on Hata Global&apos;s REST and WebSocket APIs with one consistent integration surface.
      </Translate>
    ),
    link: '/global/v5/guide',
    linkLabel: <Translate id="homepage.card.global.link">Read the guide</Translate>,
    internal: true,
    tags: [
      <Translate id="homepage.card.global.tag.1">REST + WebSocket</Translate>,
      <Translate id="homepage.card.global.tag.2">Spot / Derivatives</Translate>,
      <Translate id="homepage.card.global.tag.3">Production-ready</Translate>,
    ],
  },
];

const secondaryCards = [
  {
    title: <Translate id="homepage.card.mechanics.title">Learn Exchange Mechanics</Translate>,
    description: (
      <Translate id="homepage.card.mechanics.desc">
        Understand order types, margin modes, settlement rules, and market structure before you ship trading logic into production.
      </Translate>
    ),
    link: 'https://support.hata.io',
    linkLabel: <Translate id="homepage.card.mechanics.link">Help Center</Translate>,
    external: true,
  },
];

function Card({ title, eyebrow, description, link, linkLabel, external, internal, tags = [], links = [], secondary = false }) {
  const linkProps = internal
    ? { to: link }
    : { href: link, ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) };
  const LinkComponent = internal ? Link : 'a';

  return (
    <article className={clsx(styles.card, secondary && styles.secondaryCard)}>
      <div className={styles.cardAccent} aria-hidden="true" />
      <div className={styles.cardInner}>
        {eyebrow && <div className={styles.cardEyebrow}>{eyebrow}</div>}
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDescription}>{description}</p>
        {tags.length > 0 && (
          <div className={styles.tagRow}>
            {tags.map((tag, idx) => (
              <span key={idx} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        )}
        {links.length > 0 && (
          <div className={styles.linkCluster}>
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.miniLink}>
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
      <div className={styles.cardFooter}>
        <LinkComponent {...linkProps} className={styles.cardLink}>
          <span>{linkLabel}</span>
          <span className={styles.cardLinkArrow} aria-hidden="true">
            →
          </span>
        </LinkComponent>
      </div>
    </article>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.sectionIntro}>
          <div className={styles.sectionEyebrow}>
            <Translate id="homepage.section.eyebrow">Developer Toolkit</Translate>
          </div>
          <h2 className={styles.sectionTitle}>
            <Translate id="homepage.section.title">Choose your Hata integration path</Translate>
          </h2>
          <p className={styles.sectionDescription}>
            <Translate id="homepage.section.desc">
              Start with the official V5 API on the platform you integrate with — Hata Malaysia or Hata Global.
            </Translate>
          </p>
        </div>

        <div className={styles.primaryGrid}>
          {primaryCards.map((card) => (
            <Card key={card.link} {...card} />
          ))}
        </div>

        <div className={styles.secondaryGrid}>
          {secondaryCards.map((card) => (
            <Card key={card.link} {...card} secondary />
          ))}
        </div>
      </div>
    </section>
  );
}
