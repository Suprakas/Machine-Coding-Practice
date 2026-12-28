import { useState, useRef, useEffect } from "react";
import "./App.css";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE = 2 * 1024 * 1024;
const MAX_IMAGES = 5;

function App() {
  const [images, setImages] = useState([]);
  const [error, setError] = useState("");

  const activeUrls = useRef(new Set());

  // Release remaining object URLs on unmount
  useEffect(() => {
    const urls = activeUrls.current;

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    e.target.value = "";

    if (!files.length) return;

    const errors = [];

    // Validate file type and size
    const validFiles = files.filter((file) => {
      if (!ALLOWED_TYPES.includes(file.type)) {
        errors.push(`${file.name}: Invalid file type.`);
        return false;
      }

      if (file.size > MAX_FILE_SIZE) {
        errors.push(`${file.name}: File exceeds 2 MB.`);
        return false;
      }

      return true;
    });

    // Restrict maximum image count
    const remainingSlots = MAX_IMAGES - images.length;

    if (validFiles.length > remainingSlots) {
      errors.push(`Maximum ${MAX_IMAGES} images are allowed.`);
    }

    const acceptedFiles = validFiles.slice(0, remainingSlots);

    setError(errors.join(" "));

    // Generate and track preview URLs
    const newImages = acceptedFiles.map((file) => {
      const previewUrl = URL.createObjectURL(file);

      activeUrls.current.add(previewUrl);

      return {
        id: crypto.randomUUID(),
        name: file.name,
        size: file.size,
        previewUrl,
      };
    });

    setImages((prev) => [...prev, ...newImages]);
  };

  const handleRemove = (id) => {
    const image = images.find((image) => image.id === id);

    if (!image) return;

    URL.revokeObjectURL(image.previewUrl);
    activeUrls.current.delete(image.previewUrl);

    setImages((prev) => prev.filter((image) => image.id !== id));
  };

  const handleClearAll = () => {
    activeUrls.current.forEach((url) => {
      URL.revokeObjectURL(url);
    });

    activeUrls.current.clear();

    setImages([]);
    setError("");
  };

  return (
    <div className="container">
      <h3>Image Upload and Preview</h3>

      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        onChange={handleFileChange}
        disabled={images.length >= MAX_IMAGES}
      />

      <p>{images.length} of {MAX_IMAGES} images selected</p>

      {error && <p className="error">{error}</p>}

      <div className="image-list">
        {images.map((image) => (
          <div key={image.id} className="image-item">
            <img src={image.previewUrl} alt={image.name} />

            <p>File Name: {image.name}</p>
            <p>
              File Size: {(image.size / 1024).toFixed(2)} KB
            </p>

            <button onClick={() => handleRemove(image.id)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={handleClearAll}
        disabled={images.length === 0 && !error}
      >
        Clear All
      </button>
    </div>
  );
}

export default App;