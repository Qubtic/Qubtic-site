'use client';
import './CloudinaryUploader.styles.css';

import React, { useState, useRef, useId } from 'react';
import { UploadCloud, Image as ImageIcon, Trash2, FolderOpen, AlertCircle } from 'lucide-react';
import Image from 'next/image';
import { CloudImage } from '@/components/ui/CloudImage';
import { MediaLibraryModal } from './MediaLibraryModal';
import { TechLoader } from '@/components/ui/TechLoader';
import './cloudinary-uploader.css';
import { canPreviewPluginLogo } from '@/lib/plugin-logo';

interface CloudinaryUploaderProps {
  value?: string;
  onChange: (value: string) => void;
  label?: string;
  folder?: string;
  variant?: 'default' | 'logo';
}

export function CloudinaryUploader({
  value = '',
  onChange,
  label = 'Image Asset',
  folder = 'qubtic_uploads',
  variant = 'default',
}: CloudinaryUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);
  const [prevValue, setPrevValue] = useState(value);
  if (prevValue !== value) {
    setPrevValue(value);
    setImageError(false);
  }
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const referenceId = useId();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', folder);

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to upload image to Cloudinary');
      }

      onChange(data.public_id || data.secure_url);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Image upload failed';
      setError(msg);
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const isLocalFile = value.startsWith('/');
  const isCloudinary = value && !isLocalFile;
  const supportedLocal = isLocalFile;
  const supportedUrl = value.startsWith('https:');
  const canPreviewLogo = canPreviewPluginLogo(value);
  const unavailableLogo = imageError || Boolean(value && !canPreviewLogo);

  if (variant === 'logo') return <>
    <section className="asset-logo" aria-label={label} aria-busy={uploading}>
      <header className="asset-logo__header"><h4><ImageIcon size={17} aria-hidden="true"/>{label}</h4>{value && <span className="asset-logo__source">{isLocalFile ? 'Site asset' : 'Cloudinary'}</span>}</header>
      <div className="asset-logo__content">
        <div className="asset-logo__preview">
          {value && !unavailableLogo ? supportedLocal || supportedUrl ?
            <Image src={value} alt="Plugin logo preview" width={112} height={112} className="asset-logo__image" onError={() => setImageError(true)}/> :
            <CloudImage src={value} alt="Plugin logo preview" width={112} height={112} className="asset-logo__image" crop={{ type: 'fit', source: true }} onError={() => setImageError(true)}/> :
            <div className="asset-logo__empty">{unavailableLogo ? <AlertCircle size={26} aria-hidden="true"/> : <ImageIcon size={26} aria-hidden="true"/>}<span>{unavailableLogo ? 'Preview unavailable' : 'No logo yet'}</span></div>}
        </div>
        <div className="asset-logo__controls">
          <p>Use a square logo. Your full image stays visible.</p>
          <input type="file" ref={fileInputRef} accept="image/*" onChange={handleFileUpload} className="asset-logo__file" aria-label="Choose plugin logo file" disabled={uploading}/>
          <div className="asset-logo__buttons">
            <button type="button" className="asset-logo__upload" disabled={uploading} onClick={() => fileInputRef.current?.click()}><UploadCloud size={16} aria-hidden="true"/>{uploading ? 'Uploading…' : value ? 'Replace logo' : 'Upload logo'}</button>
            <button type="button" disabled={uploading} onClick={() => setIsMediaModalOpen(true)}><FolderOpen size={16} aria-hidden="true"/>Media library</button>
          </div>
          {value && <button type="button" className="asset-logo__remove" aria-label="Remove plugin logo" disabled={uploading} onClick={() => onChange('')}><Trash2 size={14} aria-hidden="true"/>Remove logo</button>}
        </div>
      </div>
      {error && <p className="asset-logo__error" role="alert"><AlertCircle size={15} aria-hidden="true"/>{error}</p>}
      <details className="asset-logo__reference"><summary>Asset reference</summary><label htmlFor={referenceId}>Cloudinary ID or image path<input id={referenceId} value={value} onChange={event => onChange(event.target.value)} disabled={uploading} spellCheck={false} placeholder="Choose an image or paste its reference"/></label></details>
    </section>
    <MediaLibraryModal isOpen={isMediaModalOpen} onClose={() => setIsMediaModalOpen(false)} selectedPublicId={value} onSelect={publicId => { onChange(publicId); setIsMediaModalOpen(false); }}/>
  </>;

  return (
    <>
      <div className="x-cloudinary-uploader-div-1">
        {/* Header Bar */}
        <div className="x-cloudinary-uploader-div-2">
          <label className="x-cloudinary-uploader-label-3">
            <ImageIcon className="x-cloudinary-uploader-image-icon-4" />
            <span>{label}</span>
          </label>

          <div className="x-cloudinary-uploader-div-5">
            {isCloudinary && (
              <span className="x-cloudinary-uploader-span-6">
                Cloudinary Asset
              </span>
            )}
            {isLocalFile && (
              <span className="x-cloudinary-uploader-span-7">
                Local Static Asset
              </span>
            )}
            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="x-cloudinary-uploader-button-8"
                title="Clear image"
              >
                <Trash2 className="x-cloudinary-uploader-trash2-9" />
                <span>Remove</span>
              </button>
            )}
          </div>
        </div>

        <div className="x-cloudinary-uploader-div-10">
          {/* Action Buttons & Input */}
          <div className="x-cloudinary-uploader-div-11">
            <div className="x-cloudinary-uploader-div-12">
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleFileUpload}
                className="x-cloudinary-uploader-input-13"
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="x-cloudinary-uploader-button-14"
              >
                {uploading ? (
                  <TechLoader size="inline" text="Uploading File" />
                ) : (
                  <>
                    <UploadCloud className="x-cloudinary-uploader-upload-cloud-15" />
                    <span>Upload New Image</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsMediaModalOpen(true)}
                className="x-cloudinary-uploader-button-16"
              >
                <FolderOpen className="x-cloudinary-uploader-folder-open-17" />
                <span>Browse Media Library</span>
              </button>
            </div>

            <div>
              <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="e.g. qubtic_uploads/sample_image or /images/work-1.jpg"
                className="x-cloudinary-uploader-input-18"
              />
            </div>

            {error && <p className="x-cloudinary-uploader-p-19">{error}</p>}
          </div>

          {/* Live Preview Box */}
          <div className="x-cloudinary-uploader-div-20">
            <div className="x-cloudinary-uploader-div-21">
              {value && !imageError ? (
                <div className="x-cloudinary-uploader-div-22">
                  {isLocalFile ? (
                    <Image
                      src={value}
                      alt="Local asset preview"
                      fill
                      className="x-cloudinary-uploader-image-23"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <CloudImage
                      src={value}
                      alt="Cloudinary asset preview"
                      fill
                      className="x-cloudinary-uploader-image-23"
                      crop={{ type: 'auto', source: true }}
                    />
                  )}
                </div>
              ) : (
                <div className="x-cloudinary-uploader-div-24">
                  {imageError ? (
                    <>
                      <AlertCircle className="x-cloudinary-uploader-alert-circle-25" />
                      <span className="x-cloudinary-uploader-span-26">Invalid Image Path</span>
                      <span className="x-cloudinary-uploader-span-27">Click &quot;Browse Media Library&quot; to pick an asset</span>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="x-cloudinary-uploader-image-icon-28" />
                      <span className="x-cloudinary-uploader-span-29">No Image Selected</span>
                      <span className="x-cloudinary-uploader-span-27">Upload a file or pick from Cloudinary</span>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Cloudinary Media Library Modal Picker */}
      <MediaLibraryModal
        isOpen={isMediaModalOpen}
        onClose={() => setIsMediaModalOpen(false)}
        selectedPublicId={value}
        onSelect={(publicId) => {
          onChange(publicId);
          setIsMediaModalOpen(false);
        }}
      />
    </>
  );
}

export default CloudinaryUploader;
