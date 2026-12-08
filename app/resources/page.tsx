import type { Metadata } from 'next';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getResources } from '@/sanity/content';
import ResourceBrowser from './ResourceBrowser';
import styles from './resources.module.css';

export const metadata: Metadata = {
  title: 'Resources | HOPE at Brown',
  description: 'Find housing services, partner organizations and legal resources in Rhode Island.',
};

export default async function ResourcesPage() {
  const resources = await getResources();

  return (
    <>
      <Header currentPath="/resources" />
      <main className={styles.main}>
        <h1 className="page-title">Resources</h1>
        <ResourceBrowser resources={resources} />
      </main>
      <Footer />
    </>
  );
}
