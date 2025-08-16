import { preconnect } from "react-dom";
import "./App.css";
import { Die } from "./Components/Die";
import React from "react";
import { nanoid, random } from "nanoid";
import { isLabelWithInternallyDisabledControl } from "@testing-library/user-event/dist/utils";

import ReactConfetti from "react-confetti";
{
  // return new Array(10).fill(0).map(() => Math.ceil(Math.random() * 6));
}

function App() {
  // function to generate 10 random numbers
  const allNewDice = () => {
    console.log("generating all new dice");
    const numbersArray = [];
    for (let i = 0; i < 10; i++) {
      const randomNumber = {
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid(),
      };
      numbersArray.push(randomNumber);
    }
    return numbersArray;
  };
  const [dice, setDice] = React.useState(allNewDice());

  // function to hold dice: sets the false isHeld property to true
  const hold = (id) => {
    setDice((oldDice) => {
      return oldDice.map((die) => {
        return die.id === id ? { ...die, isHeld: !die.isHeld } : die;
      });
    });
  };

  let dieElement = dice.map((die) => {
    return (
      <Die
        value={die.value}
        isHeld={die.isHeld}
        id={die.id}
        key={die.id}
        onClick={() => hold(die.id)}
      />
    );
  })

  // logic to change "roll" to "new game" if game is won
  let gameWon = false;
  if (
    dice.every((die) => die.isHeld) &&
    dice.every((die) => die.value === dice[0].value)
  ) {
    gameWon = true;
  }

  const newGame = () => {
    setDice(allNewDice);
  };

  // function to roll the dice if its isHeld property is false
  const rollDice = () => {
    {
      gameWon
        ? setDice(allNewDice)
        : setDice((oldDice) => {
            return oldDice.map((die) => {
              return die.isHeld
                ? die
                : { ...die, value: Math.ceil(Math.random() * 6) };
            });
          });
    }
  };
  return (
    <>
      <main>
        {gameWon ? <ReactConfetti /> : undefined}
        <h3>Tenzies</h3>
        <p>
          Roll until all dice are the same. Click each die to freeze it at its
          current value between rolls
        </p>
        <div className="die-container">{dieElement}</div>

        <button className="roll-btn" onClick={rollDice}>
          {gameWon ? "New Game" : "Roll"}
        </button>
      </main>
    </>
    /*
    
    */
  );
}

export default App;
