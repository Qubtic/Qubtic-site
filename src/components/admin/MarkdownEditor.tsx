'use client';
import './MarkdownEditor.styles.css';

import React, { useState, useRef } from 'react';
import MarkdownIt from 'markdown-it';
import {
  Eye,
  Edit3,
  Columns,
  Upload,
  Image as ImageIcon,
  Bold,
  Italic,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Code,
  Link as LinkIcon,
  FileText,
  Copy,
  Check,
} from 'lucide-react';
import { MediaLibraryModal } from './MediaLibraryModal';

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
});

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  minHeight?: string;
}

export function MarkdownEditor({
  value,
  onChange,
  label = 'Content (Markdown Supported)',
  placeholder = 'Write your article or case study content in Markdown format...',
  minHeight = 'x-markdown-editor-min-height-1',
}: MarkdownEditorProps) {
  const [mode, setMode] = useState<'write' | 'split' | 'preview'>('split');
  const [showMediaModal, setShowMediaModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Insert markdown tag at current cursor position
  const insertTag = (prefix: string, suffix: string = '') => {
    if (!textareaRef.current) return;
    const el = textareaRef.current;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selectedText = value.substring(start, end);
    const replacement = `${prefix}${selectedText || 'text'}${suffix}`;

    const newValue = value.substring(0, start) + replacement + value.substring(end);
    onChange(newValue);

    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + prefix.length, end + prefix.length + (selectedText ? 0 : 4));
    }, 0);
  };

  // Handle .md file upload import
  const handleMdFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.md') && !file.name.endsWith('.markdown') && !file.name.endsWith('.txt')) {
      alert('Please select a valid .md or .markdown file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        onChange(content);
      }
    };
    reader.readAsText(file);
  };

  // Insert selected Cloudinary image into markdown
  const handleSelectCloudinaryImage = (publicId: string) => {
    const imageUrl = publicId.startsWith('http')
      ? publicId
      : `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME || 'lcdpn0a9'}/image/upload/${publicId}`;

    const mdImage = `\n![${publicId}](${imageUrl})\n`;
    if (textareaRef.current) {
      const el = textareaRef.current;
      const start = el.selectionStart;
      const newValue = value.substring(0, start) + mdImage + value.substring(start);
      onChange(newValue);
    } else {
      onChange(value + mdImage);
    }
  };

  // Render markdown to safe HTML
  const renderedHtml = md.render(value || '_No content written yet..._');

  const copyMarkdown = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="x-markdown-editor-div-2">
      {/* Label and Toolbar header */}
      <div className="x-markdown-editor-div-3">
        <label className="x-markdown-editor-label-4">
          <FileText className="x-markdown-editor-file-text-5" />
          <span>{label}</span>
        </label>

        {/* View Mode Toggle Buttons */}
        <div className="x-markdown-editor-div-6">
          <button
            type="button"
            onClick={() => setMode('write')}
            className={`x-markdown-editor-button-7 ${mode === 'write' ? 'x-markdown-editor-button-8' : 'x-markdown-editor-button-9'
              }`}
          >
            <Edit3 className="x-markdown-editor-edit3-10" />
            <span>Write</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('split')}
            className={`x-markdown-editor-button-7 ${mode === 'split' ? 'x-markdown-editor-button-8' : 'x-markdown-editor-button-9'
              }`}
          >
            <Columns className="x-markdown-editor-edit3-10" />
            <span>Split View</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('preview')}
            className={`x-markdown-editor-button-7 ${mode === 'preview' ? 'x-markdown-editor-button-8' : 'x-markdown-editor-button-9'
              }`}
          >
            <Eye className="x-markdown-editor-edit3-10" />
            <span>Preview MD</span>
          </button>
        </div>
      </div>

      {/* Editor Box */}
      <div className="x-markdown-editor-div-11">
        {/* Formatting Toolbar */}
        {mode !== 'preview' && (
          <div className="x-markdown-editor-div-12">
            <div className="x-markdown-editor-div-13">
              <button
                type="button"
                onClick={() => insertTag('# ', '')}
                className="x-markdown-editor-button-14"
                title="Heading 1"
              >
                <Heading1 className="x-markdown-editor-file-text-5" />
              </button>
              <button
                type="button"
                onClick={() => insertTag('## ', '')}
                className="x-markdown-editor-button-14"
                title="Heading 2"
              >
                <Heading2 className="x-markdown-editor-file-text-5" />
              </button>
              <span className="x-markdown-editor-span-15" />
              <button
                type="button"
                onClick={() => insertTag('**', '**')}
                className="x-markdown-editor-button-14"
                title="Bold"
              >
                <Bold className="x-markdown-editor-bold-16" />
              </button>
              <button
                type="button"
                onClick={() => insertTag('*', '*')}
                className="x-markdown-editor-button-14"
                title="Italic"
              >
                <Italic className="x-markdown-editor-bold-16" />
              </button>
              <span className="x-markdown-editor-span-15" />
              <button
                type="button"
                onClick={() => insertTag('- ', '')}
                className="x-markdown-editor-button-14"
                title="Bullet List"
              >
                <List className="x-markdown-editor-bold-16" />
              </button>
              <button
                type="button"
                onClick={() => insertTag('1. ', '')}
                className="x-markdown-editor-button-14"
                title="Numbered List"
              >
                <ListOrdered className="x-markdown-editor-bold-16" />
              </button>
              <button
                type="button"
                onClick={() => insertTag('> ', '')}
                className="x-markdown-editor-button-14"
                title="Blockquote"
              >
                <Quote className="x-markdown-editor-bold-16" />
              </button>
              <button
                type="button"
                onClick={() => insertTag('```\n', '\n```')}
                className="x-markdown-editor-button-14"
                title="Code Block"
              >
                <Code className="x-markdown-editor-bold-16" />
              </button>
              <button
                type="button"
                onClick={() => insertTag('[Link Title](', ')')}
                className="x-markdown-editor-button-14"
                title="Insert Link"
              >
                <LinkIcon className="x-markdown-editor-bold-16" />
              </button>
              <span className="x-markdown-editor-span-15" />
              <button
                type="button"
                onClick={() => setShowMediaModal(true)}
                className="x-markdown-editor-button-17"
                title="Insert Image from Cloudinary"
              >
                <ImageIcon className="x-markdown-editor-image-icon-18" />
                <span>Add Cloudinary Image</span>
              </button>
            </div>

            <div className="x-markdown-editor-div-19">
              <label className="x-markdown-editor-label-20">
                <Upload className="x-markdown-editor-upload-21" />
                <span>Import .md File</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".md,.markdown,.txt"
                  onChange={handleMdFileUpload}
                  className="x-markdown-editor-input-22"
                />
              </label>

              <button
                type="button"
                onClick={copyMarkdown}
                className="x-markdown-editor-button-23"
                title="Copy Markdown"
              >
                {copied ? <Check className="x-markdown-editor-upload-21" /> : <Copy className="x-markdown-editor-copy-24" />}
              </button>
            </div>
          </div>
        )}

        {/* Editor Main Content Container */}
        <div className={`x-markdown-editor-div-25 ${mode === 'split' ? 'x-markdown-editor-div-26' : 'x-markdown-editor-div-27'}`}>
          {/* Write Textarea */}
          {mode !== 'preview' && (
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              className={`x-markdown-editor-textarea-28 ${minHeight} x-markdown-editor-textarea-29`}
            />
          )}

          {/* Rendered Preview Box */}
          {mode !== 'write' && (
            <div className={`x-markdown-editor-textarea-28 ${minHeight} prose prose-sm x-markdown-editor-div-30`}>
              <div
                className="markdown-rendered-body"
                dangerouslySetInnerHTML={{ __html: renderedHtml }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Cloudinary Media Manager Modal Picker */}
      <MediaLibraryModal
        isOpen={showMediaModal}
        onClose={() => setShowMediaModal(false)}
        onSelect={handleSelectCloudinaryImage}
      />
    </div>
  );
}

export default MarkdownEditor;
