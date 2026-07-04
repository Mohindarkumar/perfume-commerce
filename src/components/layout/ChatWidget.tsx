import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, Send, X } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { toggleChatWidget } from '@/store/slices/uiSlice'
import { cn } from '@/lib/utils'

interface ChatMessage {
  id: string
  from: 'user' | 'agent'
  text: string
}

// TRACK2: replace mock thread with Firebase Realtime Messaging.
const initialMessages: ChatMessage[] = [
  { id: 'm1', from: 'agent', text: 'Bonjour! I\'m Camille from the Maison Noir concierge team. How can I help today?' },
]

export function ChatWidget() {
  const isOpen = useAppSelector((state) => state.ui.isChatWidgetOpen)
  const dispatch = useAppDispatch()
  const [messages, setMessages] = useState(initialMessages)
  const [draft, setDraft] = useState('')

  function sendMessage() {
    if (!draft.trim()) return
    const userMessage: ChatMessage = { id: crypto.randomUUID(), from: 'user', text: draft.trim() }
    setMessages((current) => [...current, userMessage])
    setDraft('')
    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          from: 'agent',
          text: 'Thanks for reaching out — a member of our team will follow up shortly by email.',
        },
      ])
    }, 900)
  }

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 flex h-[28rem] w-80 flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-luxe"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <p className="text-sm font-medium text-text">Concierge</p>
              <button
                type="button"
                onClick={() => dispatch(toggleChatWidget(false))}
                aria-label="Close chat"
                className="text-text-muted hover:text-text"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'max-w-[85%] rounded-lg px-3 py-2 text-sm',
                    message.from === 'agent'
                      ? 'bg-surface-raised text-text'
                      : 'ml-auto bg-primary text-primary-foreground',
                  )}
                >
                  {message.text}
                </div>
              ))}
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault()
                sendMessage()
              }}
              className="flex items-center gap-2 border-t border-border p-3"
            >
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Type a message…"
                aria-label="Message"
                className="flex-1 rounded-full border border-border-strong bg-transparent px-3 py-2 text-sm focus:outline-none focus-visible:border-accent"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
              >
                <Send className="size-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        onClick={() => dispatch(toggleChatWidget())}
        aria-label={isOpen ? 'Close concierge chat' : 'Open concierge chat'}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className="ml-auto flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-luxe"
      >
        {isOpen ? <X className="size-5" /> : <MessageCircle className="size-5" />}
      </motion.button>
    </div>
  )
}
