'use client'

import { useState, useRef, useEffect } from 'react'
import styles from './page.module.css'

interface Message {
  id: number
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: '¡Hola! Soy tu asistente virtual. ¿En qué puedo ayudarte hoy?',
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase()

    if (message.includes('hola') || message.includes('hi')) {
      return '¡Hola! ¿Cómo estás? ¿En qué puedo ayudarte?'
    } else if (message.includes('cómo estás') || message.includes('como estas')) {
      return '¡Estoy muy bien, gracias por preguntar! Funcionando perfectamente. ¿Y tú?'
    } else if (message.includes('tu nombre') || message.includes('quién eres') || message.includes('quien eres')) {
      return 'Soy un bot conversacional inteligente creado para ayudarte. ¡Puedes llamarme Bot Amigo!'
    } else if (message.includes('adiós') || message.includes('adios') || message.includes('chao') || message.includes('bye')) {
      return '¡Hasta luego! Fue un placer hablar contigo. ¡Que tengas un excelente día!'
    } else if (message.includes('gracias') || message.includes('thank')) {
      return '¡De nada! Estoy aquí para ayudarte siempre que lo necesites. 😊'
    } else if (message.includes('ayuda') || message.includes('help')) {
      return 'Puedo conversar contigo, responder preguntas simples, y ayudarte con información general. ¡Pregúntame lo que quieras!'
    } else if (message.includes('hora')) {
      return `Son las ${new Date().toLocaleTimeString('es-ES')}`
    } else if (message.includes('fecha')) {
      return `Hoy es ${new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`
    } else if (message.includes('clima') || message.includes('tiempo')) {
      return 'No tengo acceso a datos meteorológicos en tiempo real, pero espero que tengas buen clima hoy. ☀️'
    } else if (message.includes('chiste') || message.includes('joke')) {
      const jokes = [
        '¿Por qué los programadores prefieren el modo oscuro? ¡Porque la luz atrae bugs! 🐛',
        '¿Qué le dice un bit al otro? Nos vemos en el bus de datos.',
        'Un SQL entra a un bar, se acerca a dos mesas y pregunta: ¿Puedo hacer un JOIN?'
      ]
      return jokes[Math.floor(Math.random() * jokes.length)]
    } else if (message.includes('?')) {
      return 'Es una pregunta interesante. Aunque soy un bot simple, haré mi mejor esfuerzo para ayudarte. ¿Puedes darme más detalles?'
    } else {
      const responses = [
        'Interesante... cuéntame más sobre eso.',
        'Entiendo lo que dices. ¿Hay algo más en lo que pueda ayudarte?',
        '¡Eso suena genial! ¿Quieres saber algo más?',
        'Ya veo. ¿Te gustaría que hablemos de otra cosa?',
        '¡Fascinante! Sigue contándome.'
      ]
      return responses[Math.floor(Math.random() * responses.length)]
    }
  }

  const handleSend = () => {
    if (input.trim() === '') return

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: getBotResponse(input),
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <main className={styles.container}>
      <div className={styles.chatBox}>
        <div className={styles.header}>
          <div className={styles.botAvatar}>🤖</div>
          <div>
            <h1 className={styles.title}>Bot Amigo</h1>
            <p className={styles.status}>En línea</p>
          </div>
        </div>

        <div className={styles.messagesContainer}>
          {messages.map(message => (
            <div
              key={message.id}
              className={`${styles.message} ${
                message.sender === 'user' ? styles.userMessage : styles.botMessage
              }`}
            >
              <div className={styles.messageContent}>
                <p>{message.text}</p>
                <span className={styles.timestamp}>
                  {message.timestamp.toLocaleTimeString('es-ES', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className={`${styles.message} ${styles.botMessage}`}>
              <div className={styles.messageContent}>
                <div className={styles.typingIndicator}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className={styles.inputContainer}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Escribe un mensaje..."
            className={styles.input}
          />
          <button onClick={handleSend} className={styles.sendButton}>
            Enviar
          </button>
        </div>
      </div>
    </main>
  )
}
