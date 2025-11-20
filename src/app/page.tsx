'use client';

import { useState } from 'react';
import Editor from '../components/Editor';
import Preview from '../components/Preview';
import styles from './page.module.css';

export default function Home() {
  const [content, setContent] = useState('');

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Rich Text Editor</h1>
      </header>
      <main className={styles.main}>
        <div className={styles.editorSection}>
          <Editor value={content} onChange={setContent} />
        </div>
        <div className={styles.previewSection}>
          <Preview content={content} />
        </div>
      </main>
    </div>
  );
}
