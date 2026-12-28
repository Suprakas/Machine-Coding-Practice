import { useState } from "react";
import FileExplorer from "./components/FileExplorer";
import "./App.css";

const initialExplorerData = [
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

const insertNode = (nodes, parentId, newNode) => {
  return nodes.map((node) => {
    if (node.id === parentId && node.isFolder) {
      return {
        ...node,
        children: [...(node.children || []), newNode],
      };
    }

    if (node.isFolder) {
      return {
        ...node,
        children: insertNode(
          node.children || [],
          parentId,
          newNode
        ),
      };
    }

    return node;
  });
};

const deleteNode = (nodes, targetId) => {
  return nodes
    .filter((node) => node.id !== targetId)
    .map((node) => {
      if (node.isFolder) {
        return {
          ...node,
          children: deleteNode(
            node.children || [],
            targetId
          ),
        };
      }

      return node;
    });
};

function App() {
  const [explorerData, setExplorerData] = useState(
    initialExplorerData
  );

  const handleAdd = (parentId, name, type) => {
    const newNode = {
      id: crypto.randomUUID(),
      name: name.trim(),
      isFolder: type === "folder",
    };

    if (newNode.isFolder) {
      newNode.children = [];
    }

    setExplorerData((prev) =>
      insertNode(prev, parentId, newNode)
    );
  };

  const handleDelete = (id) => {
    setExplorerData((prev) => deleteNode(prev, id));
  };

  return (
    <div className="container">
      <h3>File Explorer</h3>

      {explorerData.length > 0 ? (
        explorerData.map((item) => (
          <FileExplorer
            key={item.id}
            item={item}
            onAdd={handleAdd}
            onDelete={handleDelete}
          />
        ))
      ) : (
        <p>No files or folders.</p>
      )}
    </div>
  );
}

export default App;