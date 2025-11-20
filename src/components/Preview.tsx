'use client';

import styles from './Preview.module.css';

type PreviewProps = {
  content: string;
};

export default function Preview({ content }: PreviewProps) {
  return (
    <div className={styles.previewContainer}>
      <h2 className={styles.title}>プレビュー</h2>
      <div className={styles.content} dangerouslySetInnerHTML={{ __html: content }} />
    </div>
  );
}
