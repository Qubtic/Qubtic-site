'use client';
import './MediaLibraryModal.styles.css';

import React, { useState, useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  RefreshCw,
  UploadCloud,
  Trash2,
  Check,
  Search,
  Image as ImageIcon,
  Copy,
} from 'lucide-react';
import { CloudImage } from '@/components/ui/CloudImage';
import { ConfirmModal } from './ConfirmModal';
import { TechLoader } from '@/components/ui/TechLoader';
import { LumaSpin } from '@/components/ui/luma-spin';

const emptySubscribe = () => () => {};

export interface CloudinaryResource {
  public_id: string;
  format: string;
  version: number;
  resource_type: string;
  type: string;
  created_at: string;
  bytes: number;
  width: number;
  height: number;
  secure_url: string;
}

interface MediaLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect?: (publicId: string) => void;
  selectedPublicId?: string;
}

export function MediaLibraryModal({
  isOpen,
  onClose,
  onSelect,
  selectedPublicId,
}: MediaLibraryModalProps) {
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [resources, setResources] = useState<CloudinaryResource[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchMedia = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/media');
      const data = await res.json();
      if (res.ok) {
        setResources(data.resources || []);
      } else {
        setError(data.error || 'Failed to fetch media library');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error connecting to Cloudinary';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    if (!isOpen) return;

    fetch('/api/admin/media')
      .then((res) => res.json())
      .then((data) => {
        if (!ignore) {
          if (data.resources) {
            setResources(data.resources);
          } else if (data.error) {
            setError(data.error);
          }
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!ignore) {
          const msg = err instanceof Error ? err.message : 'Error connecting to Cloudinary';
          setError(msg);
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [isOpen]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', 'qubtic_media_library');

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (res.ok && data.success) {
        fetchMedia();
        if (onSelect) {
          onSelect(data.public_id);
        }
      } else {
        alert(data.error || 'Upload failed');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      alert('Upload failed: ' + msg);
    } finally {
      setUploading(false);
    }
  };

  const [deletingPublicId, setDeletingPublicId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const requestDelete = (public_id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeletingPublicId(public_id);
  };

  const executeDelete = async () => {
    if (!deletingPublicId) return;
    setIsDeleting(true);

    try {
      const res = await fetch('/api/admin/media', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ public_id: deletingPublicId }),
      });

      if (res.ok) {
        setResources((prev) => prev.filter((item) => item.public_id !== deletingPublicId));
        setDeletingPublicId(null);
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to delete media from Cloudinary');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      alert('Error deleting file: ' + msg);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCopyId = (public_id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(public_id);
    setCopiedId(public_id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!isOpen || !isMounted) return null;

  const filteredResources = resources.filter((item) =>
    item.public_id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return createPortal(
    <div className="animate-in fade-in x-media-library-modal-div-1">
      <div className="x-media-library-modal-div-2">
        {/* Header Bar */}
        <div className="x-media-library-modal-div-3">
          <div>
            <div className="x-media-library-modal-div-4">
              <ImageIcon className="x-media-library-modal-image-icon-5" />
              <h2 className="x-media-library-modal-h2-6">
                Cloudinary Media Manager
              </h2>
            </div>
            <p className="x-media-library-modal-p-7">
              Browse, manage, and select images live from your Cloudinary account ({resources.length} items)
            </p>
          </div>

          <div className="x-media-library-modal-div-8">
            <label className={`x-media-library-modal-label-9 ${
              uploading ? 'x-media-library-modal-label-10' : 'x-media-library-modal-label-11'
            }`}>
              {uploading ? (
                <TechLoader size="inline" text="Uploading..." />
              ) : (
                <>
                  <UploadCloud className="x-media-library-modal-upload-cloud-12" />
                  <span>Upload New</span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                disabled={uploading}
                className="x-media-library-modal-input-13"
              />
            </label>
            <button
              onClick={fetchMedia}
              className="x-media-library-modal-button-14"
              title="Refresh"
            >
              <RefreshCw className={`x-media-library-modal-refresh-cw-15 ${loading ? 'x-media-library-modal-refresh-cw-16' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="x-media-library-modal-button-14"
            >
              <X className="x-media-library-modal-x-17" />
            </button>
          </div>
        </div>

        {/* Toolbar & Search */}
        <div className="x-media-library-modal-div-18">
          <div className="x-media-library-modal-div-19">
            <Search className="x-media-library-modal-search-20" />
            <input
              type="text"
              placeholder="Search images by Cloudinary public ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="x-media-library-modal-input-21"
            />
          </div>
        </div>

        {/* Content Body */}
        <div className="x-media-library-modal-div-22">
          {error && (
            <div className="x-media-library-modal-div-23">
              <div className="x-media-library-modal-div-24">
                <span className="x-media-library-modal-span-25">🔑</span>
                <span>Cloudinary API Credentials Action Required</span>
              </div>
              <p className="x-media-library-modal-p-26">
                {error}
              </p>
              <div className="x-media-library-modal-div-27">
                <p className="x-media-library-modal-p-28">How to fix:</p>
                <ol className="x-media-library-modal-ol-29">
                  <li>Go to your <strong>Cloudinary Dashboard &gt; Product Environment Credentials</strong>.</li>
                  <li>Click the 👁️ <strong>eye icon</strong> next to &quot;API secret&quot; to reveal the full unmasked secret string.</li>
                  <li>Copy the unmasked secret and update <code className="x-media-library-modal-code-30">CLOUDINARY_API_SECRET=your_secret</code> in your <code className="x-media-library-modal-code-30">.env</code> file.</li>
                </ol>
              </div>
            </div>
          )}

          {loading && resources.length === 0 ? (
            <div className="x-media-library-modal-div-31">
              <TechLoader size="md" text="Loading Cloudinary Assets..." />
            </div>
          ) : filteredResources.length === 0 && !uploading ? (
            <div className="x-media-library-modal-div-32">
              <ImageIcon className="x-media-library-modal-image-icon-33" />
              <p className="x-media-library-modal-p-34">No Cloudinary images found</p>
              <p className="x-media-library-modal-p-35">Upload an image to start using it in your website</p>
            </div>
          ) : (
            <div className="x-media-library-modal-div-36">
              {uploading && (
                <div className="animate-in fade-in zoom-in-95 x-media-library-modal-div-37">
                  <LumaSpin size={52} color="#CCFF00" />
                  <span className="x-media-library-modal-span-38">
                    <span>Uploading...</span>
                    <span className="x-media-library-modal-span-39" />
                  </span>
                  <span className="x-media-library-modal-span-40">Publishing to Cloudinary</span>
                </div>
              )}
              {filteredResources.map((item) => {
                const isSelected = selectedPublicId === item.public_id;
                return (
                  <div
                    key={item.public_id}
                    onClick={() => {
                      if (onSelect) {
                        onSelect(item.public_id);
                        onClose();
                      }
                    }}
                    className={`group x-media-library-modal-div-41 ${
                      isSelected
                        ? 'x-media-library-modal-div-42'
                        : 'x-media-library-modal-div-43'
                    }`}
                  >
                    {/* Thumbnail Image using CloudImage (CldImage wrapper) */}
                    <div className="x-media-library-modal-div-44">
                      <CloudImage
                        src={item.public_id}
                        alt={item.public_id}
                        fill
                        className="x-media-library-modal-cloud-image-45"
                        crop={{ type: 'auto', source: true }}
                      />

                      {isSelected && (
                        <div className="x-media-library-modal-div-46">
                          <Check className="x-media-library-modal-check-47" />
                        </div>
                      )}

                      <div className="x-media-library-modal-div-48">
                        <button
                          onClick={(e) => handleCopyId(item.public_id, e)}
                          className="x-media-library-modal-button-49"
                          title="Copy Public ID"
                        >
                          {copiedId === item.public_id ? <Check className="x-media-library-modal-check-50" /> : <Copy className="x-media-library-modal-copy-51" />}
                        </button>
                        <button
                          onClick={(e) => requestDelete(item.public_id, e)}
                          className="x-media-library-modal-button-52"
                          title="Delete from Cloudinary"
                        >
                          <Trash2 className="x-media-library-modal-copy-51" />
                        </button>
                      </div>
                    </div>

                    <div className="x-media-library-modal-div-53">
                      <p className="x-media-library-modal-p-54" title={item.public_id}>
                        {item.public_id}
                      </p>
                      <div className="x-media-library-modal-div-55">
                        <span>{item.format.toUpperCase()}</span>
                        <span>{item.width}×{item.height}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="x-media-library-modal-div-56">
          <span>
            Click any image to select it for your project or blog post.
          </span>
          <button
            onClick={onClose}
            className="x-media-library-modal-button-57"
          >
            Close Media Manager
          </button>
        </div>
      </div>

      <ConfirmModal
        isOpen={Boolean(deletingPublicId)}
        title="Delete Cloudinary Image?"
        message="Are you sure you want to permanently delete this image from your Cloudinary account? This action cannot be undone."
        itemName={deletingPublicId || undefined}
        isDeleting={isDeleting}
        onConfirm={executeDelete}
        onCancel={() => setDeletingPublicId(null)}
      />
    </div>,
    document.body
  );
}

export default MediaLibraryModal;
