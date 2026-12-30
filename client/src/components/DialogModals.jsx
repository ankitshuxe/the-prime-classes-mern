import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

function useNativeDialog(isOpen, onClose) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    let pressedOutside = false;
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e) => {
      pressedOutside = outside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, [onClose]);

  return ref;
}

export default function DialogModals() {
  const { activeVideo, setActiveVideo, lightboxImage, setLightboxImage } = useSiteData();
  const videoRef = useNativeDialog(Boolean(activeVideo), () => setActiveVideo(null));
  const imageRef = useNativeDialog(Boolean(lightboxImage), () => setLightboxImage(null));

  return (
    <>
      <dialog
        ref={videoRef}
        className="prime-dialog"
        aria-labelledby="video-dialog-title"
        {...{ closedby: 'any' }}
      >
        <div className="dialog-head">
          <h2 id="video-dialog-title">
            {activeVideo ? `${activeVideo.name} — ${activeVideo.achievement}` : 'Video Testimonial'}
          </h2>
          <button
            type="button"
            className="dialog-close"
            aria-label="Close video dialog"
            onClick={() => videoRef.current?.close()}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        {activeVideo && (
          <div className="video-iframe-wrap">
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
              title={`${activeVideo.name} testimonial`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
      </dialog>

      <dialog
        ref={imageRef}
        className="prime-dialog"
        aria-labelledby="lightbox-dialog-title"
        {...{ closedby: 'any' }}
      >
        <div className="dialog-head">
          <h2 id="lightbox-dialog-title">{lightboxImage?.title || 'Gallery Preview'}</h2>
          <button
            type="button"
            className="dialog-close"
            aria-label="Close image preview"
            onClick={() => imageRef.current?.close()}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        {lightboxImage && (
          <div className="dialog-body" style={{ textAlign: 'center' }}>
            <img
              src={lightboxImage.image}
              alt={lightboxImage.title}
              style={{ width: '100%', maxHeight: '72dvh', objectFit: 'contain', borderRadius: 'var(--r-md)' }}
            />
            {lightboxImage.category && (
              <p style={{ margin: '0.85rem 0 0', fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                {lightboxImage.category}
              </p>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
