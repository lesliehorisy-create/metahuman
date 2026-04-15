import { useState, useEffect } from 'react'

export type Expression = 'neutral' | 'happy' | 'sad' | 'surprised' | 'thinking' | 'worried'

const EXPRESSION_COLORS: Record<Expression, string> = {
  neutral: '#FFE4C4',
  happy: '#FFD700',
  sad: '#87CEEB',
  surprised: '#FF69B4',
  thinking: '#DDA0DD',
  worried: '#98FB98'
}

const EXPRESSION_EMOJI: Record<Expression, string> = {
  neutral: '😐',
  happy: '😊',
  sad: '😢',
  surprised: '😲',
  thinking: '🤔',
  worried: '😟'
}

export function CharacterDisplay({ 
  character, 
  expression,
  size = 'large' 
}: { 
  character: string
  expression?: Expression
  size?: 'small' | 'large'
}) {
  const [currentExpression, setCurrentExpression] = useState<Expression>(expression || 'neutral')
  
  useEffect(() => {
    if (expression) {
      setCurrentExpression(expression)
    }
  }, [expression])
  
  const characterEmojis: Record<string, string> = {
    character1: '👵',
    character2: '👴',
    character3: '👵'
  }
  
  const bgColor = EXPRESSION_COLORS[currentExpression]
  const emoji = EXPRESSION_EMOJI[currentExpression]
  const sizeClass = size === 'large' ? 'character-large' : 'character-small'
  
  return (
    <div className="character-display">
      <div 
        id="digital-human-canvas"
        className={`canvas-container ${sizeClass}`}
        style={{ backgroundColor: bgColor }}
      >
        <div className="character-avatar">
          <div className="avatar-ring" />
          <span className="character-emoji">{characterEmojis[character] || characterEmojis.character1}</span>
        </div>
        <div className="expression-indicator">
          <span className="expression-emoji">{emoji}</span>
          <span className="expression-label">{currentExpression}</span>
        </div>
        <div className="character-name">{character}</div>
      </div>
      
      <div className="expression-buttons">
        {(['neutral', 'happy', 'sad', 'surprised', 'thinking', 'worried'] as Expression[]).map(exp => (
          <button 
            key={exp}
            className={`expression-btn ${currentExpression === exp ? 'active' : ''}`}
            onClick={() => setCurrentExpression(exp)}
            style={{ backgroundColor: EXPRESSION_COLORS[exp] }}
          >
            {EXPRESSION_EMOJI[exp]}
          </button>
        ))}
      </div>
    </div>
  )
}

export function CharacterSwitcher({ 
  current, 
  onSwitch 
}: { 
  current: string
  onSwitch: (c: string) => void 
}) {
  const characters = [
    { id: 'character1', label: '角色一', emoji: '👵' },
    { id: 'character2', label: '角色二', emoji: '👴' },
    { id: 'character3', label: '角色三', emoji: '👵' }
  ]
  
  return (
    <div className="character-switcher">
      {characters.map(char => (
        <button
          key={char.id}
          className={`switch-btn ${current === char.id ? 'active' : ''}`}
          onClick={() => onSwitch(char.id)}
        >
          <span>{char.emoji}</span>
          <span>{char.label}</span>
        </button>
      ))}
    </div>
  )
}
