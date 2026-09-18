import React, { useEffect, useState, useRef } from "react";

interface LoadingScreenProps {
  onFinish: () => void;
}

const greetings = [
  "Hello",
  "Hola",
  "Bonjour",
  "Ciao",
  "Namaste",
  "こんにちは",
  "안녕하세요",
  "مرحبا",
  "Olá",
  "Hallo",
  "Welcome!",
];

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onFinish }) => {
  const [index, setIndex] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (index < greetings.length - 1) {
      const timeout = setTimeout(() => {
        setIndex((prev) => prev + 1);
      }, 250); // speed per your request
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setFadeOut(true);
      }, 600); // hold last message for a bit
      return () => clearTimeout(timeout);
    }
  }, [index]);

  useEffect(() => {
    const loader = loaderRef.current;
    if (!loader || !fadeOut) return;

    const handleTransitionEnd = () => {
      onFinish(); // only trigger after fade completes
    };

    loader.addEventListener("transitionend", handleTransitionEnd);
    return () => loader.removeEventListener("transitionend", handleTransitionEnd);
  }, [fadeOut, onFinish]);

  return (
    <div
      ref={loaderRef}
      className={`fixed top-0 left-0 w-full h-screen bg-black text-white flex items-center justify-center z-50 transition-opacity duration-700 ease-in-out ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      <h1
        key={index}
        className="text-4xl md:text-6xl font-mono animate-fadeInOut transition duration-300"
      >
        {greetings[index]}
      </h1>
    </div>
  );
};

export default LoadingScreen;
