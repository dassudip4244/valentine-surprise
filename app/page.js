"use client";
import { useState, useEffect, useRef } from "react";
import "./style.css";

export default function Home() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [started, setStarted] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const audioRef = useRef(null);
  const correctPassword = "1229";

  // Fade-in music
  const playMusic = () => {
    const audio = audioRef.current;
    audio.volume = 0;
    audio.play();
    setMusicPlaying(true);

    let vol = 0;
    const fade = setInterval(() => {
      if (vol < 1) {
        vol += 0.05;
        audio.volume = vol;
      } else {
        clearInterval(fade);
      }
    }, 200);
  };

  // Typing Love Letter
  const [typedText, setTypedText] = useState("");
  const fullText =
    " My Dear Swastika,\nYou are my once in a lifetime love. Every heartbeat whispers your name. 💖";

  useEffect(() => {
    if (accepted) {
      let i = 0;
      const interval = setInterval(() => {
        setTypedText((prev) => prev + fullText.charAt(i));
        i++;
        if (i === fullText.length) clearInterval(interval);
      }, 40);
    }
  }, [accepted]);

  return (
    <main className="container">

      {/* Background Video */}
      <video autoPlay loop muted className="bgVideo">
        <source src="/background.mp4" type="video/mp4" />
      </video>

      {/* Romantic Music */}
      <audio ref={audioRef} loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      {/* Rose Petals */}
      <div className="petals"></div>

      {!unlocked ? (
        <div className="centerBox">
          <h2 className="bigText">Enter Secret Code 🔐</h2>
          <input
            type="password"
            placeholder="Enter password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            onClick={() =>
              password === correctPassword
                ? setUnlocked(true)
                : alert("Wrong password 😝")
            }
          >
            Unlock ❤️
          </button>
        </div>
      ) : !started ? (
        <div className="centerBox">
          <h1 className="neon">For Swastika 💖</h1>

          {!musicPlaying && (
            <button className="musicBtn" onClick={playMusic}>
              Play Romantic Music 🎵
            </button>
          )}

          <button onClick={() => setStarted(true)}>
            Enter My Heart ✨
          </button>
        </div>
      ) : !accepted ? (
        <div className="centerBox">
          <h1 className="bigText">
            Will you be my Valentine? 💍
          </h1>

          <img src="/us.jpg" className="photo" />

          <div className="buttons">
            <button
              className="yesBtn"
              onClick={() => setAccepted(true)}
            >
              Yes 💕
            </button>

            <button
              className="noBtn"
              onMouseEnter={(e) => {
                e.target.style.position = "absolute";
                e.target.style.top =
                  Math.random() * window.innerHeight + "px";
                e.target.style.left =
                  Math.random() * window.innerWidth + "px";
              }}
            >
              No 🙈
            </button>
          </div>
        </div>
      ) : (
        <div className="centerBox">
          <h2 className="finalMessage">
            Best decision ever Dear Swastika. I love you • Be ready for dinner on February 14.
          </h2>

          <p className="typed">{typedText}</p>

          <button
            className="secretBtn"
            onClick={() => setShowSecret(!showSecret)}
          >
            Tap for Secret Surprise 💌
          </button>

          {showSecret && (
            <div className="secretMessage">
              I can’t wait to build our forever together. 💍✨
            </div>
          )}

          <div className="hearts"></div>
          <div className="confetti"></div>
        </div>
      )}
    </main>
  );
}
