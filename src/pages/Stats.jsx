import {useSelector} from "react-redux";

function Stats() {
  const score = useSelector((state) => state.game.score);
  return (
    <div>
      <h1 className="header">Stats</h1>
      <p className="score">Rabbit score: {score}</p>
    </div>
  )
}

export default Stats