'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Clock3, MapPin, MessageCircleMore, Phone, RotateCcw, Send, ShoppingBag, Users, Utensils, X } from 'lucide-react'
import { answerQuestion } from '../data/chatRules'
import './Chat.css'

const topics = [
  { label: 'Menu', Icon: Utensils },
  { label: 'Branches', Icon: MapPin },
  { label: 'Opening hours', Icon: Clock3 },
  { label: 'How to order', Icon: ShoppingBag },
  { label: 'Group meals', Icon: Users },
  { label: 'Contact us', Icon: Phone },
]

function Reply({ answer }) {
  return (
    <div className="chat-reply">
      <p>{answer.text}</p>
      {answer.links?.map(({ href, label }) => (
        <a key={href} href={href} target={href.startsWith('https:') ? '_blank' : undefined}
          rel="noopener noreferrer">
          {label}<ArrowUpRight size={16} aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}

export default function Chat() {
  const dialog = useRef(null)
  const thread = useRef(null)
  const input = useRef(null)
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')

  useEffect(() => {
    const panel = thread.current
    const latest = panel.querySelector('.chat-turn:last-child')
    panel.scrollTop = latest ? latest.offsetTop - 10 : 0
  }, [messages])

  function ask(question) {
    const clean = question.trim()
    if (!clean) return
    setMessages(previous => [...previous, { question: clean, answer: answerQuestion(clean) }])
    setDraft('')
  }

  function reset() {
    setMessages([])
    setDraft('')
    input.current.focus()
  }

  return (
    <>
      <button className="chat-launcher" aria-label="Ask Jofrez" aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}>
        <MessageCircleMore size={25} aria-hidden="true" />
        <span>Ask Jofrez</span>
      </button>
      <dialog ref={dialog} className="chat-panel" aria-labelledby="chat-heading" closedBy="any">
        <div className="chat-header">
          <MessageCircleMore size={28} aria-hidden="true" />
          <div>
            <h2 id="chat-heading">Ask Jofrez</h2>
            <p>Automated replies</p>
          </div>
          <button aria-label="Clear chat" title="Clear chat" onClick={reset} disabled={!messages.length && !draft}>
            <RotateCcw size={18} />
          </button>
          <button aria-label="Close chat" onClick={() => dialog.current.close()}><X size={22} /></button>
        </div>
        <div className="chat-thread" ref={thread}>
          <div role="log" aria-label="Conversation" aria-relevant="additions">
            <div className="chat-reply">
              <p>Kumusta! Pick a topic below or ask about a dish. Try “May sisig po ba?”</p>
            </div>
            {messages.map(({ question, answer }, index) => (
              <div className="chat-turn" key={index}>
                <p className="chat-question">{question}</p>
                <Reply answer={answer} />
              </div>
            ))}
          </div>
          <div className="chat-topics" role="group" aria-label="Quick questions">
            {topics.map(({ label, Icon }) => (
              <button key={label} onClick={() => ask(label)}>
                <Icon size={16} aria-hidden="true" />{label}
              </button>
            ))}
          </div>
        </div>
        <form className="chat-compose" onSubmit={event => {
          event.preventDefault()
          ask(draft)
          input.current.focus()
        }}>
          <input ref={input} type="text" aria-label="Your question" value={draft}
            onChange={e => setDraft(e.target.value)} placeholder="Ask a question…" maxLength={240}
            autoComplete="off" enterKeyHint="send" />
          <button aria-label="Send question" disabled={!draft.trim()}><Send size={19} /></button>
        </form>
      </dialog>
    </>
  )
}
