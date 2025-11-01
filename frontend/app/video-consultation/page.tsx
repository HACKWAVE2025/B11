"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/app/language-context"
import { Phone, PhoneOff, Mic, MicOff, Video, VideoOff, Users } from "lucide-react"
import Link from "next/link"

export default function VideoConsultationPage() {
  const { language } = useLanguage()
  const [callActive, setCallActive] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [callType, setCallType] = useState<"incoming" | "outgoing" | "none">("none")
  const [selectedCall, setSelectedCall] = useState<string | null>(null)

  const content = {
    en: {
      title: "Video Consultation",
      desc: "Connect with doctors and patients for real-time video consultations",
      incomingCalls: "Incoming Calls",
      outgoingCalls: "Outgoing Calls",
      noCalls: "No calls at the moment",
      acceptCall: "Accept Call",
      declineCall: "Decline Call",
      endCall: "End Call",
      mute: "Mute",
      unmute: "Unmute",
      videoOn: "Video On",
      videoOff: "Video Off",
      backHome: "Back to Home",
      callWith: "Call with",
      callDuration: "Call Duration",
      callStatus: "Call Status",
      ringing: "Ringing...",
      connected: "Connected",
      doctor: "Dr. Smith",
      patient: "Patient John",
      patient2: "Patient Sarah",
    },
    es: {
      title: "Consulta por Video",
      desc: "Conecta con médicos y pacientes para consultas de video en tiempo real",
      incomingCalls: "Llamadas Entrantes",
      outgoingCalls: "Llamadas Salientes",
      noCalls: "Sin llamadas en este momento",
      acceptCall: "Aceptar Llamada",
      declineCall: "Rechazar Llamada",
      endCall: "Finalizar Llamada",
      mute: "Silenciar",
      unmute: "Activar Sonido",
      videoOn: "Video Activado",
      videoOff: "Video Desactivado",
      backHome: "Volver a Inicio",
      callWith: "Llamada con",
      callDuration: "Duración de la Llamada",
      callStatus: "Estado de la Llamada",
      ringing: "Sonando...",
      connected: "Conectado",
      doctor: "Dra. Smith",
      patient: "Paciente John",
      patient2: "Paciente Sarah",
    },
    fr: {
      title: "Consultation Vidéo",
      desc: "Connectez-vous avec des médecins et des patients pour des consultations vidéo en temps réel",
      incomingCalls: "Appels Entrants",
      outgoingCalls: "Appels Sortants",
      noCalls: "Pas d'appels pour le moment",
      acceptCall: "Accepter l'Appel",
      declineCall: "Refuser l'Appel",
      endCall: "Terminer l'Appel",
      mute: "Couper le Son",
      unmute: "Activer le Son",
      videoOn: "Vidéo Activée",
      videoOff: "Vidéo Désactivée",
      backHome: "Retour à l'Accueil",
      callWith: "Appel avec",
      callDuration: "Durée de l'Appel",
      callStatus: "État de l'Appel",
      ringing: "Sonnerie...",
      connected: "Connecté",
      doctor: "Dr. Smith",
      patient: "Patient John",
      patient2: "Patient Sarah",
    },
  }

  const t = content[language as keyof typeof content]

  const incomingCalls = [
    { id: "1", name: t.doctor, type: "doctor", status: "ringing" },
    { id: "2", name: t.patient, type: "patient", status: "ringing" },
  ]

  const outgoingCalls = [{ id: "3", name: t.patient2, type: "patient", status: "ringing" }]

  const handleAcceptCall = (callId: string, name: string) => {
    setCallActive(true)
    setCallType("incoming")
    setSelectedCall(name)
  }

  const handleDeclineCall = () => {
    setCallType("none")
    setSelectedCall(null)
  }

  const handleEndCall = () => {
    setCallActive(false)
    setCallType("none")
    setSelectedCall(null)
    setIsMuted(false)
    setIsVideoOn(true)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <Link href="/" className="text-primary hover:text-primary/80 mb-6 inline-block">
            ← {t.backHome}
          </Link>

          <h1 className="text-4xl font-bold text-foreground mb-2">{t.title}</h1>
          <p className="text-muted-foreground mb-8">{t.desc}</p>

          {/* Active Call Display */}
          {callActive && selectedCall && (
            <Card className="mb-8 border-2 border-primary">
              <CardContent className="pt-8">
                <div className="text-center space-y-6">
                  {/* Video Area */}
                  <div className="bg-black rounded-lg h-96 flex items-center justify-center relative">
                    <div className="text-white text-center">
                      <Video className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg">
                        {t.callWith} {selectedCall}
                      </p>
                    </div>
                    {/* Local Video Preview */}
                    <div className="absolute bottom-4 right-4 w-24 h-24 bg-gray-700 rounded-lg flex items-center justify-center border-2 border-white">
                      <p className="text-white text-xs text-center">You</p>
                    </div>
                  </div>

                  {/* Call Info */}
                  <div className="space-y-2">
                    <p className="text-lg font-semibold text-foreground">
                      {t.callWith} {selectedCall}
                    </p>
                    <p className="text-sm text-green-600 font-semibold">{t.connected}</p>
                  </div>

                  {/* Call Controls */}
                  <div className="flex justify-center gap-4 flex-wrap">
                    <Button
                      onClick={() => setIsMuted(!isMuted)}
                      className={`rounded-full w-14 h-14 flex items-center justify-center ${
                        isMuted ? "bg-red-600 hover:bg-red-700" : "bg-gray-600 hover:bg-gray-700"
                      }`}
                    >
                      {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
                    </Button>

                    <Button
                      onClick={() => setIsVideoOn(!isVideoOn)}
                      className={`rounded-full w-14 h-14 flex items-center justify-center ${
                        isVideoOn ? "bg-gray-600 hover:bg-gray-700" : "bg-red-600 hover:bg-red-700"
                      }`}
                    >
                      {isVideoOn ? <Video size={24} /> : <VideoOff size={24} />}
                    </Button>

                    <Button
                      onClick={handleEndCall}
                      className="rounded-full w-14 h-14 flex items-center justify-center bg-red-600 hover:bg-red-700"
                    >
                      <PhoneOff size={24} />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Incoming Calls */}
          {!callActive && (
            <>
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">{t.incomingCalls}</h2>
                {incomingCalls.length === 0 ? (
                  <p className="text-muted-foreground">{t.noCalls}</p>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {incomingCalls.map((call) => (
                      <Card key={call.id} className="border-border">
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <Users className="w-8 h-8 text-primary" />
                              <div>
                                <p className="font-semibold text-foreground">{call.name}</p>
                                <p className="text-sm text-muted-foreground">{t.ringing}</p>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-3">
                            <Button
                              onClick={() => handleAcceptCall(call.id, call.name)}
                              className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                            >
                              <Phone size={16} className="mr-2" />
                              {t.acceptCall}
                            </Button>
                            <Button
                              onClick={handleDeclineCall}
                              className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                            >
                              <PhoneOff size={16} className="mr-2" />
                              {t.declineCall}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              {/* Outgoing Calls */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">{t.outgoingCalls}</h2>
                {outgoingCalls.length === 0 ? (
                  <p className="text-muted-foreground">{t.noCalls}</p>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {outgoingCalls.map((call) => (
                      <Card key={call.id} className="border-border">
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <Users className="w-8 h-8 text-primary" />
                              <div>
                                <p className="font-semibold text-foreground">{call.name}</p>
                                <p className="text-sm text-muted-foreground">{t.ringing}</p>
                              </div>
                            </div>
                          </div>
                          <Button onClick={handleDeclineCall} className="w-full bg-red-600 hover:bg-red-700 text-white">
                            <PhoneOff size={16} className="mr-2" />
                            {t.endCall}
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
