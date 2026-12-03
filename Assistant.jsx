import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Bot, Check, Lightbulb, MessageCircle, RotateCcw, Sparkles, UserRound } from 'lucide-react'
import { PageTitle } from '../components/UI'
import { readStorage, writeStorage } from '../utils/storage'

const suggestions = ['How do I make my resume stronger?', 'Help me prepare for an interview', 'What skills should I learn next?']
const makeReply = (text) => {
  const lower = text.toLowerCase()
  if (lower.includes('interview')) return 'A little preparation can make interviews feel more like conversations. Start with three short stories: a project you’re proud of, a challenge you worked through, and a time you learned something quickly. For each, jot down the situation, what you did, and what changed. Then prepare two curious questions for the team. Want to practice a specific question?'
  if (lower.includes('resume')) return 'A strong resume makes your contribution easy to picture. Try pairing action verbs with concrete outcomes, even for class projects: what did you build, what tools did you use, and what changed because of your work? Tailor a few details to each role, and ask a friend to scan it for clarity. This is general guidance, not an AI review of your resume.'
  if (lower.includes('skill') || lower.includes('learn')) return 'A good next skill is one that supports something you want to build. If frontend work interests you, consider deepening JavaScript fundamentals, then practice React by shipping a small accessible project. Keep the scope friendly: one useful feature, a tidy README, and a little reflection on what you learned. You can track your progress in My Skills.'
  if (lower.includes('career') || lower.includes('job') || lower.includes('intern')) return 'Start with what gives you energy: the problems you enjoy, the kind of team you thrive in, and skills you want to use more. Then explore a handful of roles, notice patterns in the requirements, and choose one small action for this week. You don’t need your whole path mapped out to take a meaningful next step.'
  return 'That’s a thoughtful question. Try breaking it into one small thing you can explore today and one person you could ask about their experience. I’m a local demo assistant, so my replies are general starter prompts rather than AI-generated career advice. What part would you like to think through first?'
}
export default function Assistant() {
  const [messages, setMessages] = useState(() => readStorage('nexora-chat', []))
  const [text, setText] = useState('')
  const [typing, setTyping] = useState(false)
  const [error, setError] = useState('')
  const scrollRef = useRef(null)
  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' }) }, [messages, typing])
  const send = async (value = text) => {
    const content = value.trim()
    if (!content || typing) return
    const next = [...messages, { id: Date.now(), role: 'user', text: content }]
    try { writeStorage('nexora-chat', next); setMessages(next); setText(''); setError('') } catch (caught) { setError(caught.message); return }
    setTyping(true)
    window.setTimeout(() => {
      const complete = [...next, { id: Date.now() + 1, role: 'assistant', text: makeReply(content) }]
      try { writeStorage('nexora-chat', complete); setMessages(complete) } catch (caught) { setError(caught.message) }
      setTyping(false)
    }, 750)
  }
  const clear = () => {
    try { writeStorage('nexora-chat', []); setMessages([]); setError('') } catch (caught) { setError(caught.message) }
  }
  return <div className="assistant-page"><PageTitle eyebrow="A SPACE TO THINK IT THROUGH" title="Your career, in conversation." description="An easy place to untangle a question and find a next step." action={<button className="button button-glass" onClick={clear}><RotateCcw size={14} /> New conversation</button>} />
    <div className="assistant-disclaimer"><Sparkles size={15} /><span><b>Local demo assistant.</b> Replies use simple on-device topic matching. No AI service is connected, and nothing here is a substitute for professional advice.</span></div>
    <div className="assistant-layout"><section className="glass chat-panel"><div className="chat-header"><span className="chat-bot-icon"><Bot size={18} /></span><span><b>Your thinking partner</b><small><i className="online-dot" /> Demo mode · replies may be generic</small></span><span className="chat-safe">LOCAL DEMO</span></div>
      <div className="chat-messages" ref={scrollRef}>
        {!messages.length && <div className="chat-welcome"><div className="welcome-sparkle"><Sparkles size={22} /></div><h2>What’s on your mind?</h2><p>No perfect questions needed. We can start wherever you are.</p><div className="prompt-grid">{suggestions.map((prompt) => <button key={prompt} onClick={() => send(prompt)}><span><Lightbulb size={14} /></span>{prompt}<ArrowUp size={14} /></button>)}</div></div>}
        {messages.map((message) => <div className={`message-row ${message.role}`} key={message.id}><span className={`message-avatar ${message.role}`}>{message.role === 'assistant' ? <Bot size={15} /> : <UserRound size={15} />}</span><div className="message-content"><small>{message.role === 'assistant' ? 'NEXORA · DEMO' : 'YOU'}</small><p>{message.text}</p></div></div>)}
        {typing && <div className="message-row assistant"><span className="message-avatar assistant"><Bot size={15} /></span><div className="typing-bubble"><i /><i /><i /></div></div>}
      </div>
      {error && <div className="form-error chat-error">{error}</div>}
      <form className="chat-composer" onSubmit={(e) => { e.preventDefault(); send() }}><textarea value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }} rows="1" placeholder="Share what you’re thinking about..." aria-label="Message the demo assistant" /><button className="send-button" disabled={!text.trim() || typing} aria-label="Send message"><ArrowUp size={18} /></button></form>
      <span className="chat-footnote"><Check size={12} /> Your conversation stays in this browser. Press Enter to send · Shift + Enter for a new line.</span>
    </section>
    <aside className="glass assistant-side"><span className="eyebrow">A FEW PLACES TO BEGIN</span><h3>Small questions count, too.</h3>{suggestions.map((prompt, index) => <button className="assistant-side-prompt" key={prompt} onClick={() => send(prompt)}><span>0{index + 1}</span><b>{prompt}</b><ArrowUp size={14} /></button>)}<div className="assistant-side-note"><MessageCircle size={15} /><span>Curious about interviews? Ask for a practice question, then take your time answering it.</span></div><div className="assistant-demo-tag"><i /> Replies are sample prompts, not AI output</div></aside></div>
  </div>
}
