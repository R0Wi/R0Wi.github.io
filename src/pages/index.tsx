import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';
import useBaseUrl from '@docusaurus/useBaseUrl';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  const profileSrc = useBaseUrl('/img/profile.jpg');

  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Heading as="h1" className="hero__title">
              {siteConfig.title}
            </Heading>
            <p className="hero__subtitle">{siteConfig.tagline}</p>
            <p className={styles.lead}>
              Hi — I’m Robin Windey, a software developer and DevOps architect
              writing about web
              development, tooling, home-automation and practical engineering. I share
              tutorials, project notes, and code snippets to help you build
              things faster. Hope you find something useful!
            </p>

            <div className={styles.buttons}>
              <Link className={styles.primaryButton} to="/blog">
                Browse Blog
              </Link>
              <a
                className={styles.secondaryButton}
                href="https://github.com/R0Wi"
                target="_blank"
                rel="noopener noreferrer">
                View GitHub
              </a>
              <a
                className={styles.ghostButton}
                href="https://www.linkedin.com/in/robin-windey-1a58411a5/"
                target="_blank"
                rel="noopener noreferrer">
                Connect on LinkedIn
              </a>
            </div>
          </div>
          <div className={styles.heroCard}>
            <div className={styles.avatar}>
              <img src={profileSrc} alt="Robin Windey" className={styles.avatarImage} />
            </div>
            <div className={styles.cardBody}>
              <h3>Robin Windey</h3>
              <p className={styles.cardMeta}>Developer • Open Source Lover • Problem solver</p>
              <p className={styles.cardBio}>
                I focus on building reliable web apps, improving developer
                workflows, and sharing clear, example-driven guides.
              </p>
              <div className={styles.cardLinks}>
                <a href="https://github.com/R0Wi" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="https://www.linkedin.com/in/robin-windey-1a58411a5/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <Link to="/blog">Blog</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      // title={`Hello from ${siteConfig.title}`}
      description={`${siteConfig.tagline}`}>
      <HomepageHeader />
      <main>
        <HomepageFeatures />

        <section className={styles.aboutSection}>
          <div className="container">
            <Heading as="h2">💡 About & Interests</Heading>
            <p>
              I work on cloud and self-hosted tooling, backend integrations,
              and developer workflows. Recent work focuses on Nextcloud apps,
              automation (OCR workflows), and reliability in distributed
              systems. I enjoy open-source collaboration, writing practical
              tutorials, and building maintainable tooling.
            </p>
          </div>
        </section>

        <section className={styles.aboutSection}>
          <div className="container">
            <Heading as="h2">🎓 Experience & Education</Heading>
            <ul className={styles.cvList}>
              <li>
                <strong>KARL STORZ SE &amp; Co. KG</strong> — DevOps Architect
                (📍 Tuttlingen, Germany). Work includes integrations, training
                and tooling as well as designing, implementing and onboarding
                people onto CI/CD topics.
              </li>
              <li>
                <strong>Nextcloud (contributions)</strong> — Contributor to
                Nextcloud apps and documentation; active in app and core
                contributions.
              </li>
              <li>
                <strong>DHBW</strong> — Guest speaker at Duale Hochschule Baden-Württemberg
                (📍 Schwenningen, Germany). Currently giving a course about "Distibuted Systems".
              </li>
            </ul>
          </div>
        </section>

        <section className={styles.aboutSection}>
          <div className="container">
            <Heading as="h2">📫 Contact</Heading>
            <p>
              Email: <a href="mailto:ro.windey@gmail.com">ro.windey@gmail.com</a>
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
