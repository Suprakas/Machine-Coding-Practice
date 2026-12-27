import "./App.css";

const images = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  title: `Image ${index + 1}`,
  src: `https://picsum.photos/seed/image${index + 1}/600/300`,
}));

function App() {
  return (
    <div className="container">
      <h3>Lazy Loading Image Gallery</h3>

      <div className="gallery">
        {images.map((image) => (
          <div className="image-card" key={image.id}>
            <h4>{image.title}</h4>

            <img
              src={image.src}
              alt={image.title}
              width="600"
              height="300"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;