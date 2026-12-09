"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export function PackagingTurner({ front, back }: Readonly<{ front: string; back: string }>) {
  const detail = useRef<HTMLDialogElement>(null);
  const [showingBack, setShowingBack] = useState(false);
  const switchSide = showingBack ? "Vis forsiden av Harmonia-posen" : "Vis baksiden av Harmonia-posen";
  const images = [
    { face: "front", src: front, width: 365, height: 661, alt: "Forsideetiketten på Harmonia-posen", visible: !showingBack },
    { face: "back", src: back, width: 304, height: 597, alt: "Baksideetiketten på Harmonia-posen", visible: showingBack },
  ].map(({ face, visible, alt, ...image }) => (
    <Image
      key={face}
      className="packaging-label-image"
      data-face={face}
      data-visible={visible}
      aria-hidden={!visible}
      {...image}
      alt={alt}
    />
  ));

  function flipImage() {
    setShowingBack((current) => !current);
  }

  return (
    <div className="packaging-preview">
      <button className="packaging-image-toggle" type="button" aria-label={switchSide} title={switchSide} onClick={flipImage}>
        {images}
      </button>
      <button
        className="packaging-size-button packaging-enlarge"
        type="button"
        aria-label="Forstørr Harmonia-posen"
        title="Forstørr bildet"
        aria-haspopup="dialog"
        aria-controls="harmonia-visning"
        onClick={() => detail.current?.showModal()}
      >
        <span aria-hidden="true">⤢</span>
      </button>
      <dialog className="packaging-dialog" id="harmonia-visning" ref={detail} aria-labelledby="harmonia-visning-tittel">
        <div className="packaging-dialog-header">
          <h3 id="harmonia-visning-tittel">Harmonia</h3>
          <button
            className="packaging-size-button"
            type="button"
            aria-label="Tilbake til normal visning"
            title="Tilbake til normal visning"
            onClick={() => detail.current?.close()}
          >
            <span aria-hidden="true">⤡</span>
          </button>
        </div>
        <button className="packaging-detail-toggle" type="button" aria-label={switchSide} title={switchSide} onClick={flipImage}>
          {images}
        </button>
      </dialog>
    </div>
  );
}
