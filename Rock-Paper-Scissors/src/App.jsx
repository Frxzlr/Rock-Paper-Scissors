import React, { useState } from 'react'

const App = () => {

  const [playerMove, setPlayerMove] = useState("")
  const [aiMove, setAiMove] = useState("")
  const [playerPoints, setPlayerPoints] = useState(0)
  const [aiPoints, setAiPoints] = useState(0)
  const [status, setStatus] = useState("Start Playing")
  const [roundCount, setRoundCount] = useState(0)

  function playTurn(move){
    const rand = Math.floor(Math.random() * 3)

    setRoundCount(prev => prev + 1)

    let computer = ""
    if (rand === 0) computer = "🪨"
    else if (rand === 1) computer = "📄"
    else computer = "✂️"

    setPlayerMove(move)
    setAiMove(computer)

    if (move === computer){
      setStatus("Draw")
      return
    }

    if (
      (move === "🪨" && computer === "✂️") ||
      (move === "✂️" && computer === "📄") ||
      (move === "📄" && computer === "🪨")
    ){
      setPlayerPoints(prev => prev + 1)
      setStatus("You Won")
    } else {
      setAiPoints(prev => prev + 1)
      setStatus("You Lost")
    }
  }

  const resetGame = () => {
    setStatus("Start Playing")
    setAiPoints(0)
    setPlayerPoints(0)
    setPlayerMove("")
    setAiMove("")
    setRoundCount(0)
  }

  return (
    <div>
      <h1 className='Title'>Rock Paper Scissors</h1>

      <div className='Container'>

        <h3>Rounds : {roundCount}</h3> {/* moved above */}

        <h2>{status}</h2>

        <div className='ScoresBox'>
          <h2>You : {playerMove || "-"}</h2> {/* small UI tweak */}
          <h2>Computer : {aiMove || "-"}</h2>
        </div>

        <h3>Score → {playerPoints} : {aiPoints}</h3> {/* changed label */}

        <div className='ButtonsBox'>
          <button onClick={() => playTurn("🪨")}>Rock</button> {/* changed text */}
          <button onClick={() => playTurn("📄")}>Paper</button>
          <button onClick={() => playTurn("✂️")}>Scissors</button>
        </div>

        <button onClick={resetGame}>Restart Game</button> {/* renamed */}

      </div>
    </div>
  )
}

export default App