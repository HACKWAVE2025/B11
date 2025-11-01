"use client"

import { useState } from "react"
import { MessageCircle, X, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([
    { role: "bot", content: "Hello! I'm your health assistant. How can I help you today?" },
  ])
  const [input, setInput] = useState("")
  const [mode, setMode] = useState<"general" | "symptom" | "medication">("general")

  const modes = [
    { id: "general", label: "General Health" },
    { id: "symptom", label: "Symptom Checker" },
    { id: "medication", label: "Medication Info" },
  ]

  const handleSend = () => {
    if (!input.trim()) return

    setMessages([...messages, { role: "user", content: input }])
    setInput("")

    // Simulate bot response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          content: `I'm analyzing your query in ${mode} mode. This is a placeholder response. In production, this would be powered by AI.`,
        },
      ])
    }, 500)
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-40 left-8 w-14 h-14 bg-primary hover:bg-primary/90 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 z-40"
        aria-label="Chat with Assistant"
      >
        <MessageCircle size={24} />
      </button>

      {/* Chatbot Window */}
      {open && (
        <div className="fixed bottom-56 left-8 w-96 h-96 bg-card border border-border rounded-lg shadow-xl flex flex-col z-40 animate-in fade-in-0 slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-primary text-white p-4 rounded-t-lg flex items-center justify-between">
            <h3 className="font-semibold">Health Assistant</h3>
            <button onClick={() => setOpen(false)} className="hover:bg-primary/80 p-1 rounded">
              <X size={20} />
            </button>
          </div>

          {/* Mode Selector */}
          <div className="flex gap-2 p-3 border-b border-border bg-secondary/30">
            {modes.map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id as typeof mode)}
                className={`text-xs px-3 py-1 rounded transition-colors ${
                  mode === m.id ? "bg-primary text-white" : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.role === "user" ? "bg-primary text-white" : "bg-muted text-foreground"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="border-t border-border p-3 flex gap-2">
            <Input
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              className="flex-1"
            />
            <Button size="sm" onClick={handleSend} className="bg-primary hover:bg-primary/90">
              <Send size={16} />
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
