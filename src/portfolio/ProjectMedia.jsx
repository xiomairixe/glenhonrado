import { useEffect, useRef, useState } from "react";

/**
 * fit: "cover" (default) or "contain".
 * The wrapper's aspect-ratio is now derived from the FIRST image's real
 * dimensions (measured on load), so the box always matches the picture —
 * no more cropped subjects and no more empty leftover space underneath.
 */
export default function ProjectMedia({ project, fit = "cover" }) {
  const images = project.images && project.images.length > 0
    ? project.images
    : project.image
    ? [project.image]
    : [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [ratio, setRatio] = useState(4 / 3); // sensible default until the real image loads
  const intervalRef = useRef(null);
  const ratioLockedRef = useRef(false);

  useEffect(() => {
    if (isHovering && images.length > 1) {
      intervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % images.length);
      }, 1100);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isHovering, images.length]);

  const handleMouseLeave = () => {
    setIsHovering(false);
    setActiveIndex(0);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const handleBaseImgLoad = (e) => {
    if (ratioLockedRef.current) return;
    const { naturalWidth, naturalHeight } = e.target;
    if (naturalWidth && naturalHeight) {
      ratioLockedRef.current = true;
      setRatio(naturalWidth / naturalHeight);
    }
  };

  if (images.length === 0) {
    return (
      <div
        className="pm-fallback"
        style={{ background: project.color || "#0A0A0A", aspectRatio: ratio }}
      >
        <style>{`
          .pm-fallback {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: rgba(255,255,255,0.9);
            font-family: "Inter", sans-serif;
            font-weight: 700;
            font-size: 15px;
          }
        `}</style>
        {project.title}
      </div>
    );
  }

  return (
    <div
      className="pm-wrap"
      style={{ aspectRatio: ratio }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handleMouseLeave}
    >
      <style>{`
        .pm-wrap {
          position: relative;
          width: 100%;
          overflow: hidden;
          background: #F2F2F2;
          transition: aspect-ratio 0.35s ease;
        }

        .pm-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: ${fit};
          object-position: center;
          opacity: 0;
          transition: opacity 0.4s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .pm-img.pm-active {
          opacity: 1;
        }
        .pm-wrap:hover .pm-img.pm-active {
          transform: scale(1.03);
        }

        .pm-counter {
          position: absolute;
          top: 10px;
          right: 10px;
          background: rgba(10, 10, 10, 0.72);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          color: #fff;
          font-size: 11px;
          font-weight: 600;
          font-family: "Inter", sans-serif;
          padding: 3px 9px;
          border-radius: 20px;
          opacity: 0;
          transform: translateY(-4px);
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .pm-wrap:hover .pm-counter {
          opacity: 1;
          transform: translateY(0);
        }

        .pm-dots {
          position: absolute;
          bottom: 10px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 6px;
          opacity: 0;
          transition: opacity 0.2s ease;
        }
        .pm-wrap:hover .pm-dots {
          opacity: 1;
        }

        .pm-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.55);
          transition: background 0.25s ease, transform 0.25s ease;
        }
        .pm-dot.pm-dot-active {
          background: #FF5E1A;
          transform: scale(1.3);
        }
      `}</style>

      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${project.title} preview ${i + 1}`}
          className={`pm-img${i === activeIndex ? " pm-active" : ""}`}
          loading="lazy"
          onLoad={i === 0 ? handleBaseImgLoad : undefined}
        />
      ))}

      {images.length > 1 && (
        <>
          <div className="pm-counter">
            {activeIndex + 1}/{images.length}
          </div>
          <div className="pm-dots">
            {images.map((_, i) => (
              <span
                key={i}
                className={`pm-dot${i === activeIndex ? " pm-dot-active" : ""}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}