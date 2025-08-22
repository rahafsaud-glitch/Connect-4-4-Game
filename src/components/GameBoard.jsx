import React, { useEffect, useState } from "react";
import GameCircle from "./GameCircle";
import Header from "./Header";
import Footer from "./Footer";
import { getComputerMove, isDraw, isWinner } from "../helper";
import {
  GAME_STATE_DRAW,
  GAME_STATE_PLAYING,
  GAME_STATE_WIN,
  NO_PLAYER,
  NUM_CIRCLE,
  PLAYER_1,
  PLAYER_2,
} from "../Constant";
import ReactConfetti from "react-confetti";

function GameBoard() {
  const [gameBoard, setGameBoard] = useState(Array(NUM_CIRCLE).fill(NO_PLAYER));
  const [currentPlayer, setCurrentPlayer] = useState(PLAYER_1);
  const [gameState, setGameState] = useState(GAME_STATE_PLAYING);
  const [winPlayer, setWinPlayer] = useState(NO_PLAYER);

  console.log(gameBoard);

  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    console.log("initial game");
    setGameBoard(Array(NUM_CIRCLE).fill(NO_PLAYER));
    setCurrentPlayer(PLAYER_1);
    setGameState(GAME_STATE_PLAYING);
  };

  const suggestMove = () => {
    console.log("suggest");
    circleClicked(getComputerMove(gameBoard));
  };

  const initBoard = () => {
    const circle = [];
    for (let i = 0; i < NUM_CIRCLE; i++) {
      circle.push(renderCircle(i));
    }
    return circle;
  };

  const circleClicked = (id) => {
    console.log("circle clicked: " + id);

    // Player cant change circle state after clicked it
    if (gameBoard[id] !== NO_PLAYER) return;

    // when one of players win cant continue playing
    if (gameState !== GAME_STATE_PLAYING) return;

    if (isWinner(gameBoard, id, currentPlayer)) {
      setGameState(GAME_STATE_WIN);
      setWinPlayer(currentPlayer);
    }
    if (isDraw(gameBoard, id, currentPlayer)) {
      setGameState(GAME_STATE_DRAW);
      setWinPlayer(NO_PLAYER);
    }
    setGameBoard((prev) => {
      return prev.map((circle, index) => {
        if (index === id) return currentPlayer;
        return circle;
      });
    });
    setCurrentPlayer(currentPlayer === PLAYER_1 ? PLAYER_2 : PLAYER_1);
    console.log(gameBoard);
  };

  const renderCircle = (id) => {
    return (
      <GameCircle
        key={id}
        id={id}
        className={`player_${gameBoard[id]}`}
        onCircleClicked={circleClicked}
      ></GameCircle>
    );
  };
  return (
    <div>
      {gameState === GAME_STATE_WIN && <ReactConfetti />}
      <Header
        gameState={gameState}
        currentPlayer={currentPlayer}
        winPlayer={winPlayer}
      />
      <div className="gameBoard">{initBoard()}</div>
      <Footer
        onNewGameClick={initGame}
        onSuggestClick={suggestMove}
        gameState={gameState}
      />
    </div>
  );
}

export default GameBoard;
