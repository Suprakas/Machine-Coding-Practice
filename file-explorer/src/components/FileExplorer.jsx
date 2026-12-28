import { useState } from "react";

function FileExplorer({ item }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <div className="explorer-item">
      {item.isFolder ? (
        <button
          type="button"
          className="explorer-row folder"
          onClick={handleToggle}
        >
          {isExpanded ? "▾ 📂" : "▸ 📁"} {item.name}
        </button>
      ) : (
        <div className="explorer-row">
          📄 {item.name}
        </div>
      )}

      {item.isFolder && isExpanded && (
        <div className="children">
          {item.children?.length > 0 ? (
            item.children.map((child) => (
              <FileExplorer key={child.id} item={child} />
            ))
          ) : (
            <span className="empty-folder">Empty folder</span>
          )}
        </div>
      )}
    </div>
  );
}

export default FileExplorer;