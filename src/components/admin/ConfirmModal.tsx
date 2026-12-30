'use client';
import './ConfirmModal.styles.css';

import React, { useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Trash2, X } from 'lucide-react';

const emptySubscribe = () => () => {};

interface ConfirmModalProps {
  isOpen: boolean;
  title?: string;
  message?: string;
  itemName?: string;
  confirmText?: string;
  cancelText?: string;
  isDeleting?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  isOpen,
  title = 'Delete Image?',
  message = 'Are you sure you want to delete this image? This action cannot be undone.',
  itemName,
  confirmText = 'Delete Image',
  cancelText = 'Cancel',
  isDeleting = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  if (!isOpen || !isMounted) return null;

  return createPortal(
    <div className="animate-in fade-in x-confirm-modal-div-1">
      <div className="animate-in zoom-in-95 x-confirm-modal-div-2">
        {/* Close Button */}
        <button
          onClick={onCancel}
          disabled={isDeleting}
          className="x-confirm-modal-button-3"
          aria-label="Close modal"
        >
          <X className="x-confirm-modal-x-4" />
        </button>

        <div className="x-confirm-modal-div-5">
          {/* Warning Icon Badge */}
          <div className="x-confirm-modal-div-6">
            <Trash2 className="x-confirm-modal-trash2-7" />
          </div>

          {/* Title */}
          <h3 className="x-confirm-modal-h3-8">
            {title}
          </h3>

          {/* Message */}
          <p className="x-confirm-modal-p-9">
            {message}
          </p>

          {/* Highlighted Item Name (if provided) */}
          {itemName && (
            <div className="x-confirm-modal-div-10">
              {itemName}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="x-confirm-modal-div-11">
          <button
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            className="x-confirm-modal-button-12"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="x-confirm-modal-button-13"
          >
            {isDeleting ? (
              <>
                <span className="x-confirm-modal-span-14" />
                <span>Deleting...</span>
              </>
            ) : (
              <>
                <Trash2 className="x-confirm-modal-trash2-15" />
                <span>{confirmText}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default ConfirmModal;
