'use client';

import type Quill from 'quill';
import { useEffect, useRef } from 'react';
import styles from './Editor.module.css';
// @ts-ignore
import 'quill/dist/quill.snow.css';

type EditorProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function Editor({ value, onChange }: EditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const quillRef = useRef<Quill | null>(null);
  const onChangeRef = useRef(onChange);

  // onChangeを常に最新に保つ
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (!editorRef.current) return;

    let isInitialized = false;

    // Quillを動的にインポート（クライアントサイドのみ）
    import('quill').then((QuillModule) => {
      const Quill = QuillModule.default;

      if (!editorRef.current || quillRef.current || isInitialized) return;

      isInitialized = true;

      // Quillインスタンスを初期化
      const quill = new Quill(editorRef.current, {
        theme: 'snow',
        modules: {
          toolbar: [
            [{ header: [1, 2, 3, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ list: 'ordered' }, { list: 'bullet' }],
            [{ color: [] }, { background: [] }],
            [{ align: [] }],
            ['link', 'image'],
            ['clean'],
          ],
        },
        formats: [
          'header',
          'bold',
          'italic',
          'underline',
          'strike',
          'list',
          'bullet',
          'color',
          'background',
          'align',
          'link',
          'image',
        ],
      });

      quillRef.current = quill;

      // text-changeイベントをリスン
      quill.on('text-change', () => {
        const html = quill.root.innerHTML;
        onChangeRef.current(html);
      });
    });

    // クリーンアップ
    return () => {
      if (quillRef.current) {
        quillRef.current = null;
      }
    };
  }, []);

  // value propが外部から変更された時の処理
  useEffect(() => {
    if (quillRef.current) {
      const currentContent = quillRef.current.root.innerHTML;
      if (currentContent !== value) {
        quillRef.current.root.innerHTML = value;
      }
    }
  }, [value]);

  return (
    <div className={styles.editorContainer}>
      <h2 className={styles.title}>エディタ</h2>
      <div className={styles.editor}>
        <div ref={editorRef} />
      </div>
    </div>
  );
}
