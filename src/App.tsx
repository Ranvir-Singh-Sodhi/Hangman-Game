import { useCallback, useEffect, useState } from "react";
import words from "./wordList.json";
import { Keyboard } from "./components/Keyboard";
import { HangmanWord } from "./components/HangmanWord";
import { HangmanDrawing } from "./components/HangmanDrawing";

function getWord() {
  return words[Math.floor(Math.random() * words.length)];
}

function App() {
  const [WordToGuess, setWordToGuess] = useState<string>(getWord());

  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

  const incorrectLetters = guessedLetters.filter(letter => !WordToGuess.includes(letter));

  const isLoser = incorrectLetters.length >= 6;
  const isWinner = WordToGuess.split("").every(letter => guessedLetters.includes(letter));

  const addGuessedLetter = useCallback((letter: string) => {
      if (guessedLetters.includes(letter) || isLoser || isWinner) return;

    setGuessedLetters(currentLetters => [...currentLetters, letter]);
  }, [guessedLetters, isLoser, isWinner]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key;
      if (!key.match(/^[a-z]$/)) return;

      e.preventDefault();
      addGuessedLetter(key);
    }
      document.addEventListener("keydown", handler);

      return () => {
        document.removeEventListener("keydown", handler);
      }
  }, [guessedLetters]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key;
      if (key !== "Enter") return;

      e.preventDefault();
      setGuessedLetters([]);
      setWordToGuess(getWord());
    }
      document.addEventListener("keydown", handler);

      return () => {
        document.removeEventListener("keydown", handler);
      }
  }, []);

  return (
  <div style={{maxWidth: "600px", display: "flex", flexDirection: "column", gap: "2rem", margin: "0 auto", alignItems: "center"}}>
    <div style={{fontSize: "2rem", textAlign: "center"}}>
      {isWinner && "Congratulations! You won! - Refresh to try again."}
      {isLoser && `Nice try! The word was "${WordToGuess.toUpperCase()}". - Refresh to try again.`}
    </div>

    <HangmanDrawing numberofGuesses={incorrectLetters.length} />
    <HangmanWord reveal={isLoser} guessedLetters={guessedLetters} wordToGuess={WordToGuess} />
    <div style={{alignSelf: "stretch"}}>
      <Keyboard disabled={isWinner || isLoser} activeLetters = {guessedLetters.filter(letter => WordToGuess.includes(letter))} inactiveLetters={incorrectLetters} addGuessedLetter={addGuessedLetter} />
    </div>
    
  </div>
);
}

export default App
