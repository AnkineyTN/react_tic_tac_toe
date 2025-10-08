import React from "react";
import Square from "./Square";
import { calculateWinner } from "../utils";

interface Props {
  xIsNext: boolean;
  squares: Array<string>;
  onPlay: (nextSquares: string[], i: number) => void;
}

interface BoardStatus {
  winner: string;
  wincells: Array<number> | null;
  isDraw: boolean;
}

const Board: React.FC<Props> = ({xIsNext, squares, onPlay}) => {
  const handleSquareClick = (i: number) => {
    if (squares[i] || calculateWinner(squares).winner) {
      return;
    }

    const copiedSquare: Array<string> = squares.slice();
    if (xIsNext) {
      copiedSquare[i] = "X";
    } else {
      copiedSquare[i] = "O";
    }
    onPlay(copiedSquare, i);
  };

  const boardStatus: BoardStatus= calculateWinner(squares);
  let status;
  if (boardStatus?.winner) {
    status = "Winner: " + boardStatus.winner;
  } else {
    if (!boardStatus?.isDraw) {
      status = "Next player: " + (xIsNext ? "X" : "O");
    } else {
      status = "The game draw";
    }
  }

  const BOARD_SIZE: number = 3;
  const BOARDS = [];
  for (let i = 0; i < BOARD_SIZE; i++) {
    const row = [];
    for (let j = 0; j < BOARD_SIZE; j++) {
      const currentCell = i * BOARD_SIZE + j;
      row.push(
        <Square
          highlight={boardStatus.wincells?.includes(currentCell) || false}
          value={squares[currentCell]}
          handleSquareClick={() => handleSquareClick(currentCell)}
        />
      )
    }
    BOARDS.push(
      <div className="board-row">
        {row}
      </div>
    );
  }

  return (
    <>
      {BOARDS}
      <div className="status">{status}</div>
    </>
  );
};

export default Board;
