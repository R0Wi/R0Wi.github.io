import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
  link?: string;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Latest Posts',
    Svg: require('@site/static/img/feature_posts.svg').default,
    description: (
      <>
        Read tutorials, deep-dives and project notes. Browse
        the blog for the most recent posts.
      </>
    ),
    link: '/blog',
  },
  {
    title: 'Projects',
    Svg: require('@site/static/img/feature_projects.svg').default,
    description: (
      <>
        Short writeups and source links for tools and projects I maintain and
        contribute to. See code examples and architecture notes.
      </>
    ),
  },
  {
    title: 'Tips & Snippets',
    Svg: require('@site/static/img/feature_snippets.svg').default,
    description: (
      <>
        Useful snippets and recipes for common dev tasks — from Git workflows
        to build tooling.
      </>
    ),
  },
];

function Feature({title, Svg, description, link}: FeatureItem) {
  const Container: any = link ? Link : 'div';
  const containerProps = link ? { to: link, className: clsx('col col--4') } : { className: clsx('col col--4') };

  return (
    <Container {...containerProps}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </Container>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
