import { useEffect, useRef, useState } from "react";
import ScrollReveal from "./ScrollReveal";
import correctAnswerSound from "../assets/correct_answer.mp3";

const memoryPairs = [
  { id: "react", label: "React", emoji: "⚛️" },
  { id: "flutterflow", label: "FlutterFlow", emoji: "🟦" },
  { id: "tailwind", label: "Tailwind", emoji: "🌬️" },
  { id: "node", label: "Node.js", emoji: "🟢" },
  { id: "aws", label: "AWS", emoji: "☁️" },
  { id: "git", label: "Git", emoji: "🔀" },
];

const createShuffledDeck = () =>
  [...memoryPairs, ...memoryPairs]
    .map((card, index) => ({
      ...card,
      uid: `${card.id}-${index}-${Math.random()}`,
    }))
    .sort(() => Math.random() - 0.5);

export default function MemoryMatchGame({ onContactClick }) {
  const [deck, setDeck] = useState([]);
  const [firstPick, setFirstPick] = useState(null);
  const [secondPick, setSecondPick] = useState(null);
  const [lockBoard, setLockBoard] = useState(false);
  const [hasWon, setHasWon] = useState(false);
  const victorySoundRef = useRef(null);

  useEffect(() => {
    setDeck(createShuffledDeck());
  }, []);

  useEffect(() => {
    victorySoundRef.current = new Audio(correctAnswerSound);
  }, []);

  useEffect(() => {
    if (!firstPick || !secondPick) return undefined;

    if (firstPick.id === secondPick.id) {
      setDeck((currentDeck) => {
        const updatedDeck = currentDeck.map((card) =>
          card.id === firstPick.id ? { ...card, matched: true } : card,
        );

        // Check the win condition directly inside the click cycle
        if (updatedDeck.every((card) => card.matched)) {
          setHasWon(true);

          // Play the chime immediately in the user interaction thread
          if (victorySoundRef.current) {
            victorySoundRef.current.currentTime = 0;
            victorySoundRef.current.play().catch((err) => {
              console.error("Audio playback failed:", err);
            });
          }
        }

        return updatedDeck;
      });

      setFirstPick(null);
      setSecondPick(null);
      setLockBoard(false);
      return undefined;
    }

    setLockBoard(true);
    const timeout = setTimeout(() => {
      setFirstPick(null);
      setSecondPick(null);
      setLockBoard(false);
    }, 850);

    return () => clearTimeout(timeout);
  }, [firstPick, secondPick]);

  const handleCardClick = (card) => {
    if (lockBoard || card.matched || card === firstPick) return;

    if (!firstPick) {
      setFirstPick(card);
      return;
    }

    setSecondPick(card);
  };

  const restartGame = () => {
    setDeck(createShuffledDeck());
    setFirstPick(null);
    setSecondPick(null);
    setLockBoard(false);
    setHasWon(false);
  };

  return (
    <ScrollReveal className="relative mx-auto w-full max-w-lg" stagger={120}>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-5 backdrop-blur-xl shadow-2xl shadow-black/20">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-gray-400">
              Tech-Stack Memory Match
            </p>
            <h3 className="mt-1 text-lg sm:text-xl font-bold text-white">
              Flip matching skill cards
            </h3>
          </div>
          <button
            type="button"
            onClick={restartGame}
            className="rounded-full border border-purple-accent/30 bg-purple-accent/10 px-3 py-1 text-xs font-semibold text-purple-light transition-colors hover:bg-purple-accent/20"
          >
            Reset
          </button>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
          {deck.map((card) => {
            const isFlipped =
              card.matched || card === firstPick || card === secondPick;

            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => handleCardClick(card)}
                className={`group aspect-square rounded-2xl transition-transform duration-300 ${
                  isFlipped ? "scale-[1.02]" : "hover:scale-[1.03]"
                } ${card.matched ? "cursor-default" : "cursor-pointer"}`}
                aria-label={isFlipped ? `${card.label} card` : "Hidden card"}
              >
                <div
                  className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${isFlipped ? "rotate-y-180" : ""}`}
                >
                  <div
                    className={`absolute inset-0 rounded-2xl border border-white/10 bg-gradient-to-br from-purple-accent/20 via-blue-accent/15 to-teal-accent/10 shadow-lg shadow-black/10 backface-hidden ${isFlipped ? "opacity-0" : "opacity-100"}`}
                  >
                    <div className="flex h-full items-center justify-center">
                      <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-white/10 text-xl sm:text-2xl text-white/80">
                        ?
                      </div>
                    </div>
                  </div>

                  <div
                    className={`absolute inset-0 rounded-2xl border border-purple-accent/30 bg-[#12192a] p-2 sm:p-3 text-center shadow-lg shadow-black/20 backface-hidden ${isFlipped ? "opacity-100" : "opacity-0"}`}
                  >
                    <div className="flex h-full flex-col items-center justify-center gap-1 sm:gap-2 rounded-xl bg-gradient-to-br from-purple-accent/10 to-blue-accent/10">
                      <div className="text-2xl sm:text-3xl">{card.emoji}</div>
                      <p className="text-[11px] sm:text-xs font-semibold tracking-wide text-white">
                        {card.label}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-center text-[11px] sm:text-xs text-gray-400">
          Match the skills to keep them revealed.
        </p>
      </div>

      {hasWon && (
        <div className="absolute inset-0 z-20 flex items-center justify-center rounded-3xl bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl border border-teal-accent/30 bg-[#0f1726] p-5 text-center shadow-2xl shadow-black/50">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-teal-accent/15 text-2xl text-teal-accent">
              ✨
            </div>
            <h4 className="text-lg font-bold text-white">You cleared it!</h4>
            <p className="mt-2 text-sm text-gray-300">
              Let's build something together!
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={onContactClick}
                className="flex-1 rounded-xl bg-gradient-to-r from-purple-accent to-blue-accent px-4 py-2 text-sm font-semibold text-white transition-transform hover:scale-105"
              >
                Go to Contact Form
              </button>
              <button
                type="button"
                onClick={restartGame}
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-gray-200 transition-colors hover:bg-white/10"
              >
                Play again
              </button>
            </div>
          </div>
        </div>
      )}
    </ScrollReveal>
  );
}
