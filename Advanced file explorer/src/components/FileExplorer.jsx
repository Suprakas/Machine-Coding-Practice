import { useState } from "react";

function FileExplorer({ item, onAdd, onDelete }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [addType, setAddType] = useState(null);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleCancel = () => {
    setName("");
    setAddType(null);
    setError("");
  };

  const handleToggle = () => {
    if (isExpanded) {
      handleCancel();
    }

    setIsExpanded((prev) => !prev);
  };

  const handleAddClick = (type) => {
    setAddType(type);
    setName("");
    setError("");
    setIsExpanded(true);
  };

  const validateName = (value) => {
    if (!value) {
      return "Name is required.";
    }

    const isDuplicate = item.children?.some(
      (child) => child.name === value
    );

    if (isDuplicate) {
      return "Name already exists in this folder.";
    }

    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const validationError = validateName(trimmedName);

    if (validationError) {
      setError(validationError);
      return;
    }

    onAdd(item.id, trimmedName, addType);
    handleCancel();
  };

  return (
    <div className="explorer-item">
      <div className="item-row">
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

        <div className="actions">
          {item.isFolder && (
            <>
              <button
                type="button"
                onClick={() => handleAddClick("file")}
              >
                + File
              </button>

              <button
                type="button"
                onClick={() => handleAddClick("folder")}
              >
                + Folder
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => onDelete(item.id)}
          >
            Delete
          </button>
        </div>
      </div>

      {item.isFolder && isExpanded && addType && (
        <div>
          <form
            className="add-input"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  handleCancel();
                }
              }}
              placeholder={`Enter ${addType} name`}
              autoFocus
            />

            <button type="submit">Add</button>

            <button
              type="button"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </form>

          {error && <p className="error">{error}</p>}
        </div>
      )}

      {item.isFolder && isExpanded && (
        <div className="children">
          {item.children?.length > 0 ? (
            item.children.map((child) => (
              <FileExplorer
                key={child.id}
                item={child}
                onAdd={onAdd}
                onDelete={onDelete}
              />
            ))
          ) : (
            <span className="empty-folder">
              Empty folder
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default FileExplorer;