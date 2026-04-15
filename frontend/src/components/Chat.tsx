import { useState, useRef, useEffect } from 'react'
import type { Expression } from './CharacterDisplay'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

interface RiskLevel {
  level: 'low' | 'medium' | 'high'
  triggered: boolean
}

interface SpeechRecognitionEvent {
  resultIndex: number
  results: SpeechRecognitionResultList
}

interface SpeechRecognitionResultList {
  length: number
  item(index: number): SpeechRecognitionResult
  [index: number]: SpeechRecognitionResult
}

interface SpeechRecognitionResult {
  length: number
  item(index: number): SpeechRecognitionAlternative
  [index: number]: SpeechRecognitionAlternative
  isFinal: boolean
}

interface SpeechRecognitionAlternative {
  transcript: string
  confidence: number
}

interface SpeechRecognitionErrorEvent {
  error: string
}

interface SpeechRecognitionConstructor {
  new (): SpeechRecognition
  prototype: SpeechRecognition
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean
  interimResults: boolean
  lang: string
  onresult: ((event: SpeechRecognitionEvent) => void) | null
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
}

declare global {
  interface Window {
    SpeechRecognition: SpeechRecognitionConstructor
    webkitSpeechRecognition: SpeechRecognitionConstructor
  }
}

export function Chat({ onExpressionChange }: { onExpressionChange: (e: Expression) => void }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [streamingContent, setStreamingContent] = useState('')
  const [riskLevel, setRiskLevel] = useState<RiskLevel>({ level: 'low', triggered: false })
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState('')
  const messageListRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const speechRecognitionRef = useRef<SpeechRecognition | null>(null)
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isRecordingRef = useRef(false)

  useEffect(() => {
    if (messageListRef.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight
    }
  }, [messages, streamingContent])

  useEffect(() => {
    isRecordingRef.current = isRecording
  }, [isRecording])

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognition = new SpeechRecognitionCtor()
      recognition.continuous = true
      recognition.interimResults = true
      recognition.lang = 'zh-CN'

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        let finalTranscript = ''
        let interimTranscript = ''

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i]
          const transcript = result[0].transcript
          if (result.isFinal) {
            finalTranscript += transcript
          } else {
            interimTranscript += transcript
          }
        }

        if (finalTranscript) {
          setInput(prev => prev + finalTranscript)
          setTranscript('')
        } else {
          setTranscript(interimTranscript)
        }

        if (silenceTimerRef.current) {
          clearTimeout(silenceTimerRef.current)
        }
        if (interimTranscript) {
          silenceTimerRef.current = setTimeout(() => {
            setInput(prev => prev + interimTranscript)
            setTranscript('')
          }, 2000)
        }
      }

      recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        console.error('Speech recognition error:', event.error)
        setIsRecording(false)
      }

      recognition.onend = () => {
        if (isRecordingRef.current) {
          recognition.start()
        }
      }

      speechRecognitionRef.current = recognition
    }

    return () => {
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current)
      }
      speechRecognitionRef.current?.stop()
    }
  }, [])

  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`
    }
  }

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'zh-CN'
      utterance.rate = 1.0
      utterance.pitch = 1.0
      window.speechSynthesis.speak(utterance)
    }
  }

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input
    }
    setMessages(prev => [...prev, userMessage])
    const currentInput = input
    setInput('')
    setLoading(true)
    setStreamingContent('')
    onExpressionChange('thinking')

    try {
      const response = await fetch('/api/v1/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: currentInput,
          session_id: 'default'
        })
      })

      if (!response.ok) throw new Error('Network error')

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let fullResponse = ''

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          const lines = chunk.split('\n')

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const data = JSON.parse(line.slice(6))
                if (data.content) {
                  fullResponse += data.content
                  setStreamingContent(fullResponse)
                }
                if (data.done) {
                  setRiskLevel({
                    level: data.risk_level || 'low',
                    triggered: data.intervention_triggered || false
                  })
                }
              } catch {
              }
            }
          }
        }
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: fullResponse || '抱歉，我没有收到回复。'
      }
      setMessages(prev => [...prev, assistantMessage])
      setStreamingContent('')
      onExpressionChange('happy')
      speak(fullResponse || '')
    } catch (error) {
      console.error('Chat error:', error)
      onExpressionChange('sad')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const toggleRecording = () => {
    if (isRecording) {
      speechRecognitionRef.current?.stop()
      mediaRecorderRef.current?.stop()
      setIsRecording(false)
    } else {
      if (speechRecognitionRef.current) {
        try {
          speechRecognitionRef.current.start()
          setIsRecording(true)
          setTranscript('')
        } catch (error) {
          console.error('Failed to start speech recognition:', error)
        }
      } else {
        navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
          const mediaRecorder = new MediaRecorder(stream)
          mediaRecorderRef.current = mediaRecorder
          mediaRecorder.start()
          setIsRecording(true)
        }).catch(error => {
          console.error('Failed to access microphone:', error)
        })
      }
    }
  }

  return (
    <div className="chat-section">
      {riskLevel.triggered && (
        <div className={`risk-indicator ${riskLevel.level}`}>
          <span>⚠️</span>
          <span>风险等级: {riskLevel.level === 'low' ? '低' : riskLevel.level === 'medium' ? '中' : '高'}</span>
        </div>
      )}

      <div className="chat-container">
        <div className="chat-header">
          <div className="chat-title">情感陪护对话</div>
          <div className="status-badge">
            {loading ? '正在思考...' : messages.length > 0 ? '在线' : '等待开始'}
          </div>
        </div>

        <div className="message-list" ref={messageListRef}>
          {messages.length === 0 && !loading && (
            <div className="empty-state">
              <div className="empty-state-icon">💬</div>
              <div className="empty-state-text">
                输入您想说的话，开始与数字人对话吧
              </div>
            </div>
          )}

          {messages.map(msg => (
            <div key={msg.id} className={`message-wrapper ${msg.role}`}>
              <div className="message-avatar">
                {msg.role === 'user' ? '👤' : '🤖'}
              </div>
              <div className={`message-content ${msg.role === 'user' ? 'user-msg' : 'assistant-msg'}`}>
                {msg.content}
              </div>
            </div>
          ))}

          {loading && streamingContent && (
            <div className="message-wrapper assistant">
              <div className="message-avatar">🤖</div>
              <div className="message-content assistant-msg">
                {streamingContent}
                <span className="typing-cursor">▊</span>
              </div>
            </div>
          )}

          {loading && !streamingContent && (
            <div className="typing-indicator">
              <div className="typing-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}

          {transcript && (
            <div className="message-wrapper user">
              <div className="message-avatar">👤</div>
              <div className="message-content user-msg" style={{ opacity: 0.6 }}>
                {transcript}
                <span className="typing-cursor">▊</span>
              </div>
            </div>
          )}
        </div>

        <div className="input-area">
          <div className="input-wrapper">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => {
                setInput(e.target.value)
                adjustTextareaHeight()
              }}
              onKeyDown={handleKeyDown}
              placeholder="输入消息..."
              rows={1}
              disabled={loading}
            />
          </div>

          <button
            className={`action-btn voice ${isRecording ? 'recording' : ''}`}
            onClick={toggleRecording}
            disabled={loading}
            title={isRecording ? '停止录音' : '开始录音'}
          >
            {isRecording ? '⏹' : '🎤'}
          </button>

          <button
            className="action-btn primary"
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            title="发送消息"
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  )
}
