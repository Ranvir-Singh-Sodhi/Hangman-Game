import styles from "./Keyboard.module.css"

type KeyboardProps = {
    activeLetters: string[]
    inactiveLetters: string[]
    disabled?: boolean
    addGuessedLetter: (letter: string) => void
}

export function Keyboard( {activeLetters, disabled=false, inactiveLetters, addGuessedLetter}: KeyboardProps) {
    const KEYS = [
        "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
        "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"
    ]

    return (
        <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(75px, 1fr))", gap: "1.1rem"}}>
            {KEYS.map(key => {
                const isActive = activeLetters.includes(key);
                const isInactive = inactiveLetters.includes(key);
                return <button disabled={isInactive || isActive || disabled} onClick={() => addGuessedLetter(key)} className={`${styles.btn} ${isActive ? styles.active : isInactive ? styles.inactive : ""}`} key={key}>{key}</button>
            })}
        </div>
    )
}