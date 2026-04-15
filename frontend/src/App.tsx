import { useState } from 'react'
import { Chat, CharacterDisplay, CharacterSwitcher, type Expression } from './components'

function App() {
  const [currentCharacter, setCurrentCharacter] = useState('character1')
  const [expression, setExpression] = useState<Expression>('neutral')

  return (
    <div className="app">
      <header className="header">
        <h1>情感陪护数字人</h1>
        <CharacterSwitcher 
          current={currentCharacter}
          onSwitch={setCurrentCharacter} 
        />
      </header>
      
      <main className="main">
        <CharacterDisplay 
          character={currentCharacter}
          expression={expression}
        />
        
        <Chat 
          onExpressionChange={setExpression}
        />
      </main>
    </div>
  )
}

export default App