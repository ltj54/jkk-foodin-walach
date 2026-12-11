"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";

type PackagingProps = Readonly<{ slug: string; name: string; front: StaticImageData }>;

export function PackagingPreview({ slug, name, front }: PackagingProps) {
  const detail = useRef<HTMLDialogElement>(null);
  const dialogId = `${slug}-visning`;
  const closeLabel = "Tilbake til normal visning";
  const enlargeLabel = `Forstørr ${name}-posen`;
  const frontAlt = `Forsideetiketten på ${name}-posen`;

  return (
    <div className="packaging-preview">
      <button
        className="packaging-open"
        type="button"
        title={enlargeLabel}
        aria-label={enlargeLabel}
        aria-haspopup="dialog"
        aria-controls={dialogId}
        onClick={() => detail.current?.showModal()}
      >
        <span className="coffee-photo-frame">
          <Image className="coffee-photo" src={front} alt={frontAlt} />
        </span>
        <span className="packaging-size-button packaging-enlarge" aria-hidden="true">⤢</span>
      </button>
      <dialog className="packaging-dialog" id={dialogId} ref={detail} aria-labelledby={`${dialogId}-tittel`}>
        <div className="packaging-dialog-header">
          <h3 id={`${dialogId}-tittel`}>{name}</h3>
          <button
            className="packaging-size-button"
            type="button"
            aria-label={closeLabel}
            title={closeLabel}
            onClick={() => detail.current?.close()}
          >
            <span aria-hidden="true">⤡</span>
          </button>
        </div>
        <Image className="packaging-detail-photo" src={front} alt={frontAlt} />
      </dialog>
    </div>
  );
}
