import * as Dialog from '@radix-ui/react-dialog';
import { ArrowLeft, ArrowRight, ArrowUpRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useState, type ReactElement } from 'react';

type Screenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type Project = {
  name: string;
  description: string;
  detail: string;
  stack: string;
  screenshots: Screenshot[];
  links?: { label: string; href: string }[];
};

function GalleryContent({ project }: { project: Project }) {
  const { name, detail, screenshots, links } = project;
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const { src, alt, caption } = screenshots[index];
  const count = screenshots.length;
  const ZoomIcon = zoomed ? ZoomOut : ZoomIn;

  function move(offset: number) {
    setIndex(current => (current + offset + count) % count);
    setZoomed(false);
  }

  return (
    <Dialog.Content
      className="portfolio gallery"
      onKeyDown={event => {
        if (zoomed || count === 1) return;
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
      }}
    >
      <div className="gallery-header">
        <Dialog.Title>{name}</Dialog.Title>
        <Dialog.Close aria-label="Close gallery"><X size={22} /></Dialog.Close>
      </div>
      <Dialog.Description>{detail}</Dialog.Description>
      <div className="gallery-frame" key={src} data-zoomed={zoomed}>
        <button
          type="button"
          className="gallery-image"
          aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
          onClick={() => setZoomed(!zoomed)}
        >
          <img src={src} alt={alt} />
          <ZoomIcon size={19} aria-hidden="true" />
        </button>
      </div>
      <div className="gallery-footer">
        <div aria-live="polite" aria-atomic="true">
          <span className="sr-only">{alt} </span>
          {caption}
        </div>
        {count > 1 && (
          <div className="gallery-steps">
            <button type="button" aria-label="Previous screenshot" onClick={() => move(-1)}>
              <ArrowLeft size={18} />
            </button>
            <span className="mono">{index + 1} / {count}</span>
            <button type="button" aria-label="Next screenshot" onClick={() => move(1)}>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
      {links && (
        <div className="gallery-links">
          {links.map(({ label, href }) => (
            <a key={href} href={href}>{label} <ArrowUpRight size={17} aria-hidden="true" /></a>
          ))}
        </div>
      )}
    </Dialog.Content>
  );
}

export default function ProjectGallery({ project, children }: { project: Project; children: ReactElement }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="gallery-overlay">
          <GalleryContent project={project} />
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
