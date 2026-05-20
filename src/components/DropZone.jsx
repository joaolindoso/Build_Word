import "./DropZone.css";

export default function DropZone({
  letter,
  isActive,
  onDrop,
  onDragOver,
  onDragLeave,
}) {
  const handleDragOver = (e) => {
    e.preventDefault();
    onDragOver && onDragOver();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const fromIndex = parseInt(e.dataTransfer.getData("text/plain"), 10);
    onDrop && onDrop(fromIndex);
  };

  return (
    <div
      className={`drop-zone ${isActive ? "active" : ""} ${
        letter ? "filled" : ""
      }`}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDragLeave={onDragLeave}>
      {letter || ""}
    </div>
  );
}
