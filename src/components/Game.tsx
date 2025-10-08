import { useState } from "react";
import Board from "./Board";

const Game = () => {
  const [history, setHistory] = useState([{
    squares: Array(9).fill(null),
    latestMove: 0
  }]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = (currentMove % 2 === 0);
  const currentSquares = history[currentMove].squares;
  const [isAscending, setIsAscending] = useState(false);

  const handlePlay = (nextSquares: Array<string>, latestMove: number) => {
    const oldHistory = history.slice(0, currentMove + 1);
    setHistory([...oldHistory, {
      squares: nextSquares,
      latestMove
    }]);
    setCurrentMove(oldHistory.length);
  };

  const jumpTo = (moveNumber: number) => {
    setCurrentMove(moveNumber);
  }

  const movesHistory = history.map((history, number: number) => {
    let desc: string = "";
    if (number == 0) {
      desc = "Go to start the game";
    } else {
      const latestRowMove = Math.floor(history.latestMove / 3) + 1;
      const latestColMove = history.latestMove % 3 + 1;
      desc = `Go to move #${number} (${latestRowMove}, ${latestColMove})`;
    }

    return (
      <li>
        {
            (currentMove === number) ? (
              <p>{desc}</p>
             ) : (
              <button key={number} onClick={() => jumpTo(number)}>{desc}</button>
            )
        }
      </li>
    );
  });

  if (isAscending) {
    movesHistory.reverse();
  }

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <button className="sort--btn" onClick={() => setIsAscending(!isAscending)}>Sort move history: {isAscending ? "asc" : "desc"}</button>
        <ol>{movesHistory}</ol>
      </div>
    </div>
  );
};

export default Game;
