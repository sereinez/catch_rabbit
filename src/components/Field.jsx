import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { incrementScore } from "../store/gameSlice";
import { useGetPhrasesQuery } from "../store/phrasesApi";

function Field() {
  const { data: phrases = [] } = useGetPhrasesQuery();
  const [pos, setPos] = useState({ x: 200, y: 150 });
  const score = useSelector((state) => state.game.score);
  useEffect(() => {
    document.title = `Score: ${score}`;
    const best = Number(window.localStorage.getItem("best")) || 0;
    window.localStorage.setItem("best", score > best ? score : best);
  }, [score]);
  const dispatch = useDispatch();
  const [message, setMessage] = useState("");
  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const dx = x - (pos.x + 15);
    const dy = y - (pos.y + 15);
    if (Math.hypot(dx, dy) < 16) {
      setPos({ x: Math.random() * 470, y: Math.random() * 370 });
    }
  }
  function onClick(e) {
    e.stopPropagation();
    dispatch(incrementScore());
    setMessage("");
  }
  function handleMiss() {
    if (phrases.length === 0) return;
    const i = Math.floor(Math.random() * phrases.length);
    setMessage(phrases[i]);
  }
  return (
    <>
      <p className="score">Score: {score}</p>
      <p className="message">{message}</p>
      <div className="field" onClick={handleMiss} onMouseMove={handleMove}>
        <div
          className="bunny"
          onClick={onClick}
          style={{ left: pos.x, top: pos.y }}
        ></div>
      </div>
    </>
  );
}

export default Field;
