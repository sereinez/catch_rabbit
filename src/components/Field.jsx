import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { incrementScore } from "../store/gameSlice";

const phrases = ["Try better!", "Dumb shot!", "Lowskill!"];

function Field() {
  const [pos, setPos] = useState({ x: 200, y: 150 });
  const score = useSelector((state) => state.game.score);
  const dispatch = useDispatch();
  const [message, setMessage] = useState("");
  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const dx = x - (pos.x + 15);
    const dy = y - (pos.y + 15);
    if (Math.hypot(dx, dy) < 10) {
      setPos({ x: Math.random() * 470, y: Math.random() * 370 });
    }
  }
  function onClick(e) {
    e.stopPropagation();
    dispatch(incrementScore());
    setMessage("");
  }
  function handleMiss() {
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
