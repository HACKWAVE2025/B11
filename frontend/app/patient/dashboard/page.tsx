"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LogOut, Calendar, FileText, MessageSquare, AlertCircle, Video } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function PatientDashboard() {
  const [language, setLanguage] = useState("en")
  const [patientEmail, setPatientEmail] = useState("")
  const router = useRouter()

  useEffect(() => {
    const email = localStorage.getItem("patientEmail")
    if (!email) {
      router.push("/patient/login")
    } else {
      setPatientEmail(email)
    }
  }, [router])

  const content = {
    en: {
      welcome: "Welcome back",
      dashboard: "Patient Dashboard",
      logout: "Logout",
      appointments: "Upcoming Appointments",
      noAppointments: "No appointments scheduled",
      scheduleAppointment: "Schedule Appointment",
      healthRecords: "Health Records",
      viewRecords: "View Records",
      messages: "Messages",
      viewMessages: "View Messages",
      emergency: "Emergency",
      callEmergency: "Call Emergency",
      reports: "Recent Reports",
      viewReports: "View Reports",
      consultations: "Video Consultations",
      startConsultation: "Start Consultation",
    },
    es: {
      welcome: "Bienvenido de vuelta",
      dashboard: "Panel del Paciente",
      logout: "Cerrar Sesión",
      appointments: "Próximas Citas",
      noAppointments: "No hay citas programadas",
      scheduleAppointment: "Programar Cita",
      healthRecords: "Registros de Salud",
      viewRecords: "Ver Registros",
      messages: "Mensajes",
      viewMessages: "Ver Mensajes",
      emergency: "Emergencia",
      callEmergency: "Llamar Emergencia",
      reports: "Reportes Recientes",
      viewReports: "Ver Reportes",
      consultations: "Consultas por Video",
      startConsultation: "Iniciar Consulta",
    },
    fr: {
      welcome: "Bienvenue",
      dashboard: "Tableau de Bord Patient",
      logout: "Déconnexion",
      appointments: "Rendez-vous à Venir",
      noAppointments: "Aucun rendez-vous programmé",
      scheduleAppointment: "Programmer un Rendez-vous",
      healthRecords: "Dossiers de Santé",
      viewRecords: "Voir les Dossiers",
      messages: "Messages",
      viewMessages: "Voir les Messages",
      emergency: "Urgence",
      callEmergency: "Appeler Urgence",
      reports: "Rapports Récents",
      viewReports: "Voir les Rapports",
      consultations: "Consultations Vidéo",
      startConsultation: "Démarrer une Consultation",
    },
  }

  const t = content[language as keyof typeof content]

  const handleLogout = () => {
    localStorage.removeItem("patientEmail")
    router.push("/")
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header language={language} setLanguage={setLanguage} />

      <main className="flex-1 px-4 md:px-8 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-12">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">{t.dashboard}</h1>
              <p className="text-muted-foreground">
                {t.welcome}, <span className="text-primary font-semibold">{patientEmail}</span>
              </p>
            </div>
            <Button onClick={handleLogout} variant="outline" className="gap-2 border-border bg-transparent">
              <LogOut size={18} />
              {t.logout}
            </Button>
          </div>

          {/* Quick Actions Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Appointments */}
            <Card className="border-border hover:shadow-lg transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Calendar size={20} className="text-primary" />
                  {t.appointments}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{t.noAppointments}</p>
                <Button className="w-full bg-primary hover:bg-primary/90">{t.scheduleAppointment}</Button>
              </CardContent>
            </Card>

            {/* Health Records */}
            <Card className="border-border hover:shadow-lg transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <FileText size={20} className="text-accent" />
                  {t.healthRecords}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Access your medical history</p>
                <Button variant="outline" className="w-full border-border bg-transparent">
                  {t.viewRecords}
                </Button>
              </CardContent>
            </Card>

            {/* Messages */}
            <Card className="border-border hover:shadow-lg transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <MessageSquare size={20} className="text-primary" />
                  {t.messages}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Chat with your doctors</p>
                <Button variant="outline" className="w-full border-border bg-transparent">
                  {t.viewMessages}
                </Button>
              </CardContent>
            </Card>

            {/* Video Consultations */}
            <Card className="border-border hover:shadow-lg transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Video size={20} className="text-accent" />
                  {t.consultations}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Connect via video call</p>
                <Button variant="outline" className="w-full border-border bg-transparent">
                  {t.startConsultation}
                </Button>
              </CardContent>
            </Card>

            {/* Reports */}
            <Card className="border-border hover:shadow-lg transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <FileText size={20} className="text-primary" />
                  {t.reports}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">View your health reports</p>
                <Button variant="outline" className="w-full border-border bg-transparent">
                  {t.viewReports}
                </Button>
              </CardContent>
            </Card>

            {/* Emergency */}
            <Card className="border-border border-destructive/50 bg-destructive/5 hover:shadow-lg transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                  <AlertCircle size={20} />
                  {t.emergency}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Quick access to emergency services</p>
                <Button className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground">
                  {t.callEmergency}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Health Summary Section */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Health Summary</CardTitle>
              <CardDescription>Your recent health metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="p-4 bg-secondary/30 rounded-lg">
                  <p className="text-muted-foreground text-sm mb-1">Blood Pressure</p>
                  <p className="text-2xl font-bold text-foreground">120/80</p>
                </div>
                <div className="p-4 bg-secondary/30 rounded-lg">
                  <p className="text-muted-foreground text-sm mb-1">Heart Rate</p>
                  <p className="text-2xl font-bold text-foreground">72 bpm</p>
                </div>
                <div className="p-4 bg-secondary/30 rounded-lg">
                  <p className="text-muted-foreground text-sm mb-1">Temperature</p>
                  <p className="text-2xl font-bold text-foreground">98.6°F</p>
                </div>
                <div className="p-4 bg-secondary/30 rounded-lg">
                  <p className="text-muted-foreground text-sm mb-1">BMI</p>
                  <p className="text-2xl font-bold text-foreground">22.5</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer language={language} />
    </div>
  )
}
