import { useEffect, useState } from "react";
import "./GameScreen.css";
import { words } from "../data/words";
import { shuffle } from "../utils/shuffle";
import LetterTile from "../components/LetterTile";
import DropZone from "../components/DropZone";

export default function GameScreen({ onEnd }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [targetWord, setTargetWord] = useState(words[0]);
  const [shuffledLetters, setShuffledLetters] = useState([]);
  const [slots, setSlots] = useState([]);
  const [activeSlot, setActiveSlot] = useState(null);
  const [score, setScore] = useState(0);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    const word = words[currentIndex];
    setTargetWord(word);
    const letters = word.split("");
    setShuffledLetters(shuffle(letters));
    setSlots(Array(letters.length).fill(""));
    setIsCorrect(false);
  }, [currentIndex]);

  const handleDrop = (slotIndex, fromIndex) => {
    const letter = shuffledLetters[fromIndex];
    if (!letter) return;

    const newSlots = [...slots];
    newSlots[slotIndex] = letter;
    setSlots(newSlots);

    const newShuffled = [...shuffledLetters];
    newShuffled[fromIndex] = "";
    setShuffledLetters(newShuffled);

    const filled = newSlots.join("");
    if (!newSlots.includes("")) {
      const correct = filled === targetWord;
      setIsCorrect(correct);
      if (correct) {
        setScore((prev) => prev + 1);
        setTimeout(() => {
          if (currentIndex + 1 < words.length) {
            setCurrentIndex((prev) => prev + 1);
          } else {
            onEnd(score + 1);
          }
        }, 1000);
      } else {
        setTimeout(() => {
          const letters = targetWord.split("");
          setShuffledLetters(shuffle(letters));
          setSlots(Array(letters.length).fill(""));
          setIsCorrect(false);
        }, 1000);
      }
    }
  };

  return (
    <div className="build-screen">
      <h1>Monte a Palavra</h1>
      <p className="hint">Tema: Animais brasileiros</p>
      <p className="progress">
        Palavra {currentIndex + 1} de {words.length} — Pontos: {score}
      </p>

      <div className={`slots-row ${isCorrect ? "correct" : ""}`}>
        {slots.map((letter, index) => (
          <DropZone
            key={index}
            letter={letter}
            isActive={activeSlot === index}
            onDrop={(fromIndex) => handleDrop(index, fromIndex)}
            onDragOver={() => setActiveSlot(index)}
            onDragLeave={() => setActiveSlot(null)}
          />
        ))}
      </div>

      <div className="letters-row">
        {shuffledLetters.map((letter, index) =>
          letter ? (
            <LetterTile key={index} letter={letter} index={index} />
          ) : (
            <div key={index} style={{ width: 48, height: 48 }} />
          ),
        )}
      </div>
    </div>
  );
}
