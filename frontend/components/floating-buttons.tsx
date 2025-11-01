"use client"

import { useState } from "react"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"

export default function FloatingButtons() {
  const [emergencyOpen, setEmergencyOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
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
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          content: `I'm analyzing your query in ${mode} mode. This is a placeholder response.`,
        },
      ])
    }, 500)
  }

  return (
    <>
      {/* Emergency Button */}
      <button
        onClick={() => setEmergencyOpen(true)}
        className="fixed bottom-8 left-8 w-20 h-20 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 z-50"
        style={{
          animation: "pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite, blink 0.8s ease-in-out infinite",
        }}
        aria-label="Emergency Button"
      >
        <style>{`
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.6; }
          }
          @keyframes pulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.7); }
            50% { box-shadow: 0 0 0 10px rgba(220, 38, 38, 0); }
          }
        `}</style>
        <Phone size={40} />
      </button>

      {/* Emergency Dialog */}
      <Dialog open={emergencyOpen} onOpenChange={setEmergencyOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-red-600">Emergency Services</DialogTitle>
            <DialogDescription>Contact emergency services immediately</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <p className="font-semibold text-foreground mb-2">Emergency Hotline</p>
              <p className="text-2xl font-bold text-red-600">108</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button className="bg-red-600 hover:bg-red-700 text-white">Call Emergency</Button>
              <Button variant="outline" onClick={() => setEmergencyOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
