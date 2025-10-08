import React from 'react'

interface Props {
    value: string;
    highlight: boolean;
    handleSquareClick: () => void;
}

const Square: React.FC<Props> = ({value, highlight, handleSquareClick}) => {
  const className = "square" + (highlight ? " highlight" : "");
  return (
    <button className={className}
    onClick={handleSquareClick}>{value}</button>
  )
}

export default Square