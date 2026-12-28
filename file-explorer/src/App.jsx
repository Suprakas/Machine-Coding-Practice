import FileExplorer from "./components/FileExplorer";
import "./App.css";

const explorerData = [
  {
    id: 1,
    name: "public",
    isFolder: true,
    children: [
      { id: 2, name: "index.html", isFolder: false },
      { id: 3, name: "favicon.ico", isFolder: false },
    ],
  },
  {
    id: 4,
    name: "src",
    isFolder: true,
    children: [
      {
        id: 5,
        name: "components",
        isFolder: true,
        children: [
          { id: 6, name: "Navbar.jsx", isFolder: false },
          { id: 7, name: "Footer.jsx", isFolder: false },
        ],
      },
      {
        id: 13,
        name: "utils",
        isFolder: true,
        children: [],
      },
      { id: 8, name: "App.jsx", isFolder: false },
      { id: 9, name: "App.css", isFolder: false },
      { id: 10, name: "main.jsx", isFolder: false },
    ],
  },
  { id: 11, name: "package.json", isFolder: false },
  { id: 12, name: "README.md", isFolder: false },
];

function App() {
  return (
    <div className="container">
      <h3>File Explorer</h3>

      {explorerData.map((item) => (
        <FileExplorer key={item.id} item={item} />
      ))}
    </div>
  );
}

export default App;