import "./LetterTile.css";

export default function LetterTile({ letter, index, onDragStart }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData("text/plain", index.toString());
    onDragStart && onDragStart(index);
  };

  return (
    <div className="letter-tile" draggable onDragStart={handleDragStart}>
      {letter}
    </div>
  );
}
