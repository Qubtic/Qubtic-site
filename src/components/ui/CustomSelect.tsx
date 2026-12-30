'use client';
import './CustomSelect.styles.css';

import * as React from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
}

export interface CustomSelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  name?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
}

export function CustomSelect({
  options,
  value: controlledValue,
  defaultValue,
  onChange,
  placeholder = 'Select an option',
  label,
  error,
  name,
  disabled = false,
  className,
  id,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [internalValue, setInternalValue] = React.useState<string>(
    defaultValue ?? (options[0]?.value || '')
  );
  const [focusedIndex, setFocusedIndex] = React.useState<number>(-1);

  const containerRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  const isControlled = controlledValue !== undefined;
  const currentValue = isControlled ? controlledValue : internalValue;

  const selectedOption = options.find((opt) => opt.value === currentValue) || null;

  // Handle outside click to close dropdown
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (val: string) => {
    if (!isControlled) {
      setInternalValue(val);
    }
    onChange?.(val);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (isOpen && focusedIndex >= 0 && options[focusedIndex]) {
          handleSelect(options[focusedIndex].value);
        } else {
          setIsOpen((prev) => !prev);
        }
        break;
      case 'ArrowDown':
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(0);
        } else {
          setFocusedIndex((prev) => (prev < options.length - 1 ? prev + 1 : 0));
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(options.length - 1);
        } else {
          setFocusedIndex((prev) => (prev > 0 ? prev - 1 : options.length - 1));
        }
        break;
      case 'Escape':
        e.preventDefault();
        setIsOpen(false);
        break;
      case 'Tab':
        setIsOpen(false);
        break;
    }
  };

  return (
    <div className={cn('x-custom-select-div-1', className)} ref={containerRef}>
      {label && (
        <label htmlFor={id} className="x-custom-select-label-2">
          {label}
        </label>
      )}

      {/* Hidden input for HTML form submission compatibility */}
      {name && <input type="hidden" name={name} value={currentValue} />}

      <button
        ref={triggerRef}
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        className={cn(
          'x-custom-select-button-3',
          isOpen
            ? 'x-custom-select-button-4'
            : 'x-custom-select-button-5',
          disabled && 'x-custom-select-button-6',
          error && 'x-custom-select-button-7'
        )}
      >
        <span className={cn(selectedOption ? 'x-custom-select-span-8' : 'x-custom-select-span-9')}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={cn(
            'x-custom-select-chevron-down-10',
            isOpen && 'x-custom-select-chevron-down-11'
          )}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="x-custom-select-div-12"
            role="listbox"
          >
            {options.map((option, index) => {
              const isSelected = option.value === currentValue;
              const isFocused = index === focusedIndex;

              return (
                <div
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(option.value)}
                  onMouseEnter={() => setFocusedIndex(index)}
                  className={cn(
                    'group x-custom-select-div-13',
                    isSelected
                      ? 'x-custom-select-div-14'
                      : isFocused
                      ? 'x-custom-select-div-15'
                      : 'x-custom-select-div-16'
                  )}
                >
                  <div className="x-custom-select-div-17">
                    <span>{option.label}</span>
                    {option.description && (
                      <span
                        className={cn(
                          'x-custom-select-span-18',
                          isSelected ? 'x-custom-select-span-19' : 'x-custom-select-span-20'
                        )}
                      >
                        {option.description}
                      </span>
                    )}
                  </div>
                  {isSelected && <Check className="x-custom-select-check-21" />}
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {error && <p className="x-custom-select-p-22">{error}</p>}
    </div>
  );
}
