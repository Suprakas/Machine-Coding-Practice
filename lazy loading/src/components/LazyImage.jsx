import { useState, useEffect, useRef } from "react";

function LazyImage({ src, title }) {
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const imageRef = useRef(null);

  // Observe the image wrapper
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        root: null,
        rootMargin: "100px",
        threshold: 0,
      }
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleError = () => {
    setError(true);
    setLoading(false);
  };

  return (
    <div className="image-card">
      <h4>{title}</h4>

      <div className="image-wrapper" ref={imageRef}>
        {!isVisible && (
          <div className="placeholder">Not loaded yet</div>
        )}

        {isVisible && loading && (
          <div className="placeholder">Loading...</div>
        )}

        {error && (
          <div className="placeholder error">
            Failed to load image
          </div>
        )}

        {isVisible && !error && (
          <img
            src={src}
            alt={title}
            width="600"
            height="300"
            className={loading ? "hidden" : ""}
            onLoad={() => setLoading(false)}
            onError={handleError}
          />
        )}
      </div>
    </div>
  );
}

export default LazyImage;