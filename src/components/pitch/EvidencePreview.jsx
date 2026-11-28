'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { ChartNoAxesColumn, CloudOff, X } from 'lucide-react';
import { useOnlineStatus } from './OnlineStatusProvider';

// A restrained evidence lens: optional desktop hover/focus preview, and an
// explicit, keyboard/touch-accessible larger view. The evidence text and source
// links remain available without this enhancement.
export function EvidencePreview({ src, alt, title, caption, href, children, className = '' }) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [hoverOpen, setHoverOpen] = useState(false);
  const [hoverCapable, setHoverCapable] = useState(false);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const titleId = useId();
  const reduceMotion = useReducedMotion();
  const online = useOnlineStatus();

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setHoverCapable(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!previewOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector('button')?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') setPreviewOpen(false);
      if (event.key === 'Tab') {
        const controls = dialogRef.current?.querySelectorAll('button, a[href]');
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [previewOpen]);

  function openPreview(event) {
    event.preventDefault();
    event.stopPropagation();
    setHoverOpen(false);
    setPreviewOpen(true);
  }

  return (
    <>
      <span
        className={`relative inline-flex ${className}`}
        onMouseEnter={() => hoverCapable && setHoverOpen(true)}
        onMouseLeave={() => setHoverOpen(false)}
        onFocus={() => hoverCapable && setHoverOpen(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHoverOpen(false);
        }}
      >
        {children}
        <button
          ref={triggerRef}
          type="button"
          onClick={openPreview}
          aria-label={`Preview chart: ${title}`}
          className="ml-1 inline-flex size-7 shrink-0 items-center justify-center self-center rounded-full text-primary-soft/70 transition hover:bg-primary/10 hover:text-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ChartNoAxesColumn aria-hidden="true" className="size-3.5" />
        </button>

        {hoverCapable && hoverOpen && !previewOpen && (
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={openPreview}
            className="absolute bottom-full left-0 z-40 mb-3 hidden w-[min(36rem,70vw)] overflow-hidden rounded-xl border border-border bg-background p-2 text-left shadow-2xl shadow-black/60 ring-1 ring-primary/25 md:block"
          >
            <Image
              src={src}
              alt=""
              width={1200}
              height={720}
              unoptimized
              className="aspect-[5/3] w-full rounded-lg object-cover"
            />
            <span className="block px-2 pt-2 text-xs text-foreground-muted">
              Open evidence preview
            </span>
          </button>
        )}
      </span>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {previewOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-background/70 p-4 backdrop-blur-md sm:p-8"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.18 }}
                onMouseDown={(event) => {
                  if (event.target === event.currentTarget) setPreviewOpen(false);
                }}
              >
                <motion.div
                  ref={dialogRef}
                  className="max-h-full w-full max-w-5xl overflow-y-auto rounded-2xl border border-border bg-surface p-3 shadow-2xl shadow-black/70 ring-1 ring-primary/20 sm:p-5"
                  initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.99 }}
                  transition={{ duration: reduceMotion ? 0 : 0.2 }}
                >
                  <div className="flex items-start justify-between gap-4 px-1 pb-3">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-primary-soft">
                        Evidence preview
                      </p>
                      <h2
                        id={titleId}
                        className="mt-1 font-display text-xl font-bold text-foreground"
                      >
                        {title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreviewOpen(false)}
                      aria-label="Close evidence preview"
                      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground-muted transition hover:bg-elevated hover:text-foreground"
                    >
                      <X aria-hidden="true" className="size-5" />
                    </button>
                  </div>
                  <Image
                    src={src}
                    alt={alt}
                    width={1200}
                    height={720}
                    unoptimized
                    priority
                    className="w-full rounded-xl border border-border bg-background"
                  />
                  <p className="px-1 pt-3 text-xs leading-relaxed text-foreground-muted sm:text-sm">
                    {caption}{' '}
                    {online || !href.startsWith('http') ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="font-semibold text-primary-soft underline decoration-primary/45 underline-offset-4"
                      >
                        Open the underlying research
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <CloudOff aria-hidden="true" className="size-3.5" />
                        Research summary available offline. External citation requires internet.
                      </span>
                    )}
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
