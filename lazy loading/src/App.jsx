import LazyImage from "./components/LazyImage";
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
          <LazyImage
            key={image.id}
            src={image.src}
            title={image.title}
          />
        ))}
      </div>
    </div>
  );
}

export default App;

/*
====================================================
REACT COMPONENT LAZY LOADING — React.lazy + Suspense
====================================================

React.lazy() allows us to load a component dynamically
only when it is required.

It helps reduce the initial JavaScript bundle size
through code splitting and improves initial loading
performance.

----------------------------------------------------
STEP 1: Create Dashboard.jsx inside components folder
----------------------------------------------------

function Dashboard() {
  return <h2>Welcome to Dashboard</h2>;
}

export default Dashboard;


----------------------------------------------------
STEP 2: App.jsx
----------------------------------------------------

import { useState, lazy, Suspense } from "react";

// Dynamically import the component.
// Declare lazy components outside the App component.
const Dashboard = lazy(() => import("./components/Dashboard"));

function App() {
  const [showDashboard, setShowDashboard] = useState(false);

  return (
    <div>
      <h3>React Component Lazy Loading</h3>

      <button onClick={() => setShowDashboard(prev => !prev)}>
        {showDashboard ? "Hide Dashboard" : "Show Dashboard"}
      </button>

      {showDashboard && (
        <Suspense fallback={<p>Loading Dashboard...</p>}>
          <Dashboard />
        </Suspense>
      )}
    </div>
  );
}

export default App;


----------------------------------------------------
HOW IT WORKS
----------------------------------------------------

1. Initially, showDashboard is false.
2. Dashboard component is not rendered.
3. User clicks the Show Dashboard button.
4. showDashboard becomes true.
5. React.lazy() triggers the dynamic import.
6. Suspense displays fallback UI while the module loads.
7. Once loaded, the Dashboard component is rendered.
8. React caches the resolved component module.


----------------------------------------------------
NORMAL IMPORT VS LAZY IMPORT
----------------------------------------------------

// Static import
import Dashboard from "./components/Dashboard";

// Dynamic lazy import
const Dashboard = lazy(() => import("./components/Dashboard"));


----------------------------------------------------
IMPORTANT INTERVIEW POINTS
----------------------------------------------------

1. React.lazy() is used for component-based code splitting.

2. Suspense displays fallback UI while a lazy component
   is loading.

3. React.lazy() expects a Promise that resolves to a module
   containing a default-exported component.

4. Declare lazy components outside other components
   to avoid recreating their definitions on every render.

5. React caches the loading Promise and resolved component.

6. Suspense handles the pending state, not import failures.
   Use an Error Boundary to handle failed imports.

7. React.lazy() does not require useEffect, useRef,
   IntersectionObserver or a manual loading state.

8. Common use cases:
   - Route-based lazy loading
   - Dashboard components
   - Heavy charts
   - Admin panels
   - Modals
   - Large feature modules


----------------------------------------------------
THREE TYPES OF LAZY LOADING
----------------------------------------------------

1. Native Image Lazy Loading:

   <img src={src} alt={title} loading="lazy" />

2. Custom Image Lazy Loading:

   IntersectionObserver + useRef + useEffect + useState

3. React Component Lazy Loading:

   React.lazy() + Suspense


----------------------------------------------------
KEY DIFFERENCE
----------------------------------------------------

Image lazy loading:
Defers downloading image resources.

Component lazy loading:
Defers loading JavaScript component modules.

Infinite scrolling:
Fetches additional batches of data when required.

====================================================
*/