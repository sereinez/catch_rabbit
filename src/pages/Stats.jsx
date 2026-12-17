import {useSelector} from "react-redux";

function Stats() {
  const score = useSelector((state) => state.game.score);
  const best = Number(window.localStorage.getItem("best")) || 0;
  return (
    <div>
      <h1 className="header">Stats</h1>
      <p className="score">Rabbit score: {score}</p>
      <p className="score">Best score: {best}</p>
    </div>
  )
}

export default Stats