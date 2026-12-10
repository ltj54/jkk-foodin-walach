"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

type PackagingProps = Readonly<{ slug: string; name: string; front: StaticImageData; back?: StaticImageData }>;

export function PackagingPreview({ slug, name, front, back }: PackagingProps) {
  const detail = useRef<HTMLDialogElement>(null);
  const [showingBack, setShowingBack] = useState(false);
  const dialogId = `${slug}-visning`;
  const closeLabel = "Tilbake til normal visning";
  const enlargeLabel = `Forstørr ${name}-posen`;
  const frontAlt = `Forsideetiketten på ${name}-posen`;
  const switchSide = `Vis ${showingBack ? "forsiden" : "baksiden"} av ${name}-posen`;
  const images = back && [
    { face: "front", src: front, alt: frontAlt, visible: !showingBack },
    { face: "back", src: back, alt: `Baksideetiketten på ${name}-posen`, visible: showingBack },
  ].map(({ face, visible, src, alt }) => (
    <Image
      key={face}
      className="packaging-label-image"
      data-face={face}
      data-visible={visible}
      aria-hidden={!visible}
      src={src}
      alt={alt}
    />
  ));

  function flipImage() {
    setShowingBack((current) => !current);
  }

  const enlarge = {
    "aria-label": enlargeLabel,
    "aria-haspopup": "dialog" as const,
    "aria-controls": dialogId,
    onClick: () => detail.current?.showModal(),
  };

  return (
    <div className="packaging-preview">
      {back ? (
        <>
          <button className="packaging-image-toggle" type="button" aria-label={switchSide} title={switchSide} onClick={flipImage}>
            <span className="packaging-thumbnail">{images}</span>
            <span className="packaging-side-hint" aria-hidden="true">
              {showingBack ? "↻ Vis forsiden" : "↻ Vis baksiden"}
            </span>
          </button>
          <button className="packaging-size-button packaging-enlarge" type="button" title={enlargeLabel} {...enlarge}>
            <span aria-hidden="true">⤢</span>
          </button>
        </>
      ) : (
        <button className="packaging-open" type="button" title={enlargeLabel} {...enlarge}>
          <span className="coffee-photo-frame">
            <Image className="coffee-photo" src={front} alt={frontAlt} />
          </span>
          <span className="packaging-size-button packaging-enlarge" aria-hidden="true">⤢</span>
        </button>
      )}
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
        {back ? (
          <button className="packaging-detail-toggle" type="button" aria-label={switchSide} title={switchSide} onClick={flipImage}>
            {images}
          </button>
        ) : (
          <Image className="packaging-detail-photo" src={front} alt={frontAlt} />
        )}
      </dialog>
    </div>
  );
}
