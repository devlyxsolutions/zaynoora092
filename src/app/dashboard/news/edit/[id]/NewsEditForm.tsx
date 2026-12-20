'use client';

import { useState, useRef, useMemo } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill-new/dist/quill.snow.css';
import { updateNewsArticle } from './actions';
import ImageUploadInput from '@/components/admin/ImageUploadInput';

const ReactQuill = dynamic(() => import('react-quill-new'), { ssr: false });

interface EditableNewsPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  coverImage: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
}

export default function NewsEditForm({ post }: { post: EditableNewsPost }) {
  const [content, setContent] = useState(post.content || '');
  const [coverImage, setCoverImage] = useState(post.coverImage || '');
  const quillRef = useRef<{ getEditor: () => { getSelection: (focus: boolean) => { index: number }; insertEmbed: (idx: number, type: string, val: string) => void } } | null>(null);

  const imageHandler = () => {
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    input.onchange = async () => {
      const file = input.files ? input.files[0] : null;
      if (!file) return;

      const formData = new FormData();
      formData.append('file', file);

      try {
        const res = await fetch('/api/upload', { method: 'POST', body: formData });
        if (!res.ok) throw new Error('Upload failed');
        const data = await res.json();

        const quill = quillRef.current?.getEditor();
        if (quill) {
          const range = quill.getSelection(true);
          quill.insertEmbed(range.index, 'image', data.url);
        }
      } catch (err) {
        console.error(err);
        alert('Failed to upload image.');
      }
    };
  };

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, 3, false] }],
          ['bold', 'italic', 'underline', 'strike', 'blockquote'],
          [{ list: 'ordered' }, { list: 'bullet' }, { indent: '-1' }, { indent: '+1' }],
          ['link', 'image'],
          ['clean'],
        ],
        handlers: { image: imageHandler },
      },
    }),
    []
  );

  return (
    <form action={updateNewsArticle} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px' }}>
      <input type="hidden" name="id" value={post.id} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <label htmlFor="title" style={{ fontWeight: 'bold' }}>News Title</label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={post.title}
          required
          style={{ padding: '0.8rem', border: '1px solid #ccc', borderRadius: '6px' }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <label htmlFor="slug" style={{ fontWeight: 'bold' }}>URL Slug</label>
        <input
          id="slug"
          name="slug"
          type="text"
          defaultValue={post.slug}
          required
          placeholder="my-news-article"
          style={{ padding: '0.8rem', border: '1px solid #ccc', borderRadius: '6px' }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <label style={{ fontWeight: 'bold' }}>Featured Image (Cover)</label>
        <ImageUploadInput
          name="coverImage"
          value={coverImage}
          onChange={setCoverImage}
          placeholder="https://..."
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <label style={{ fontWeight: 'bold' }}>Content (Rich Text)</label>
        <div style={{ background: 'white' }}>
          <ReactQuill
            // @ts-expect-error react-quill-new dynamic ref prop
            ref={quillRef}
            theme="snow"
            value={content}
            onChange={setContent}
            modules={modules}
            style={{ height: '300px', marginBottom: '50px' }}
          />
        </div>
        <input type="hidden" name="content" value={content} />
      </div>

      <fieldset style={{ border: '1px solid #ccc', padding: '1.5rem', borderRadius: '8px' }}>
        <legend style={{ fontWeight: 'bold', padding: '0 0.5rem' }}>SEO &amp; AEO Optimization</legend>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
          <label htmlFor="metaTitle">Meta Title (Max 60 chars)</label>
          <input
            id="metaTitle"
            name="metaTitle"
            type="text"
            defaultValue={post.metaTitle || ''}
            style={{ padding: '0.8rem', border: '1px solid #ccc', borderRadius: '6px' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="metaDescription">Meta Description (Max 160 chars)</label>
          <textarea
            id="metaDescription"
            name="metaDescription"
            rows={3}
            defaultValue={post.metaDescription || ''}
            style={{ padding: '0.8rem', border: '1px solid #ccc', borderRadius: '6px' }}
          />
        </div>
      </fieldset>

      <button
        type="submit"
        style={{ padding: '1rem', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
      >
        Update News Article
      </button>
    </form>
  );
}
