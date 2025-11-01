"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LogOut, Users, Calendar, FileText, MessageSquare, Pill, Clock } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function DoctorDashboard() {
  const [language, setLanguage] = useState("en")
  const [doctorEmail, setDoctorEmail] = useState("")
  const router = useRouter()

  useEffect(() => {
    const email = localStorage.getItem("doctorEmail")
    if (!email) {
      router.push("/doctor/login")
    } else {
      setDoctorEmail(email)
    }
  }, [router])

  const content = {
    en: {
      welcome: "Welcome back, Dr.",
      dashboard: "Doctor Dashboard",
      logout: "Logout",
      patients: "My Patients",
      viewPatients: "View All Patients",
      appointments: "Today's Appointments",
      noAppointments: "No appointments today",
      scheduleAppointment: "Schedule Appointment",
      consultations: "Pending Consultations",
      viewConsultations: "View Consultations",
      prescriptions: "Prescriptions",
      managePrescriptions: "Manage Prescriptions",
      messages: "Patient Messages",
      viewMessages: "View Messages",
      medicalRecords: "Medical Records",
      reviewRecords: "Review Records",
      schedule: "My Schedule",
      viewSchedule: "View Schedule",
      patientCount: "Active Patients",
      consultationCount: "Pending Consultations",
      appointmentCount: "Today's Appointments",
      messageCount: "Unread Messages",
    },
    es: {
      welcome: "Bienvenido de vuelta, Dr.",
      dashboard: "Panel del Doctor",
      logout: "Cerrar Sesión",
      patients: "Mis Pacientes",
      viewPatients: "Ver Todos los Pacientes",
      appointments: "Citas de Hoy",
      noAppointments: "Sin citas hoy",
      scheduleAppointment: "Programar Cita",
      consultations: "Consultas Pendientes",
      viewConsultations: "Ver Consultas",
      prescriptions: "Recetas",
      managePrescriptions: "Gestionar Recetas",
      messages: "Mensajes de Pacientes",
      viewMessages: "Ver Mensajes",
      medicalRecords: "Registros Médicos",
      reviewRecords: "Revisar Registros",
      schedule: "Mi Horario",
      viewSchedule: "Ver Horario",
      patientCount: "Pacientes Activos",
      consultationCount: "Consultas Pendientes",
      appointmentCount: "Citas de Hoy",
      messageCount: "Mensajes No Leídos",
    },
    fr: {
      welcome: "Bienvenue, Dr.",
      dashboard: "Tableau de Bord Médecin",
      logout: "Déconnexion",
      patients: "Mes Patients",
      viewPatients: "Voir Tous les Patients",
      appointments: "Rendez-vous d'Aujourd'hui",
      noAppointments: "Aucun rendez-vous aujourd'hui",
      scheduleAppointment: "Programmer un Rendez-vous",
      consultations: "Consultations en Attente",
      viewConsultations: "Voir les Consultations",
      prescriptions: "Ordonnances",
      managePrescriptions: "Gérer les Ordonnances",
      messages: "Messages des Patients",
      viewMessages: "Voir les Messages",
      medicalRecords: "Dossiers Médicaux",
      reviewRecords: "Examiner les Dossiers",
      schedule: "Mon Horaire",
      viewSchedule: "Voir l'Horaire",
      patientCount: "Patients Actifs",
      consultationCount: "Consultations en Attente",
      appointmentCount: "Rendez-vous d'Aujourd'hui",
      messageCount: "Messages Non Lus",
    },
  }

  const t = content[language as keyof typeof content]

  const handleLogout = () => {
    localStorage.removeItem("doctorEmail")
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
                {t.welcome} <span className="text-primary font-semibold">{doctorEmail.split("@")[0]}</span>
              </p>
            </div>
            <Button onClick={handleLogout} variant="outline" className="gap-2 border-border bg-transparent">
              <LogOut size={18} />
              {t.logout}
            </Button>
          </div>

          {/* Stats Overview */}
          <div className="grid md:grid-cols-4 gap-4 mb-12">
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">24</p>
                  <p className="text-muted-foreground text-sm mt-2">{t.patientCount}</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-accent">5</p>
                  <p className="text-muted-foreground text-sm mt-2">{t.consultationCount}</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">3</p>
                  <p className="text-muted-foreground text-sm mt-2">{t.appointmentCount}</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-accent">12</p>
                  <p className="text-muted-foreground text-sm mt-2">{t.messageCount}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* My Patients */}
            <Card className="border-border hover:shadow-lg transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Users size={20} className="text-primary" />
                  {t.patients}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Manage your patient list</p>
                <Button className="w-full bg-primary hover:bg-primary/90">{t.viewPatients}</Button>
              </CardContent>
            </Card>

            {/* Today's Appointments */}
            <Card className="border-border hover:shadow-lg transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Calendar size={20} className="text-accent" />
                  {t.appointments}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{t.noAppointments}</p>
                <Button variant="outline" className="w-full border-border bg-transparent">
                  {t.scheduleAppointment}
                </Button>
              </CardContent>
            </Card>

            {/* Pending Consultations */}
            <Card className="border-border hover:shadow-lg transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Clock size={20} className="text-primary" />
                  {t.consultations}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">5 consultations waiting</p>
                <Button variant="outline" className="w-full border-border bg-transparent">
                  {t.viewConsultations}
                </Button>
              </CardContent>
            </Card>

            {/* Prescriptions */}
            <Card className="border-border hover:shadow-lg transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Pill size={20} className="text-accent" />
                  {t.prescriptions}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Create and manage prescriptions</p>
                <Button variant="outline" className="w-full border-border bg-transparent">
                  {t.managePrescriptions}
                </Button>
              </CardContent>
            </Card>

            {/* Patient Messages */}
            <Card className="border-border hover:shadow-lg transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <MessageSquare size={20} className="text-primary" />
                  {t.messages}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">12 unread messages</p>
                <Button variant="outline" className="w-full border-border bg-transparent">
                  {t.viewMessages}
                </Button>
              </CardContent>
            </Card>

            {/* Medical Records */}
            <Card className="border-border hover:shadow-lg transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <FileText size={20} className="text-accent" />
                  {t.medicalRecords}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Review patient records</p>
                <Button variant="outline" className="w-full border-border bg-transparent">
                  {t.reviewRecords}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Schedule Section */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Clock size={20} className="text-primary" />
                {t.schedule}
              </CardTitle>
              <CardDescription>Your availability this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-7 gap-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                  <div key={day} className="p-4 bg-secondary/30 rounded-lg text-center">
                    <p className="font-semibold text-foreground text-sm mb-2">{day}</p>
                    <p className="text-muted-foreground text-xs">9 AM - 5 PM</p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-6 border-border bg-transparent">
                {t.viewSchedule}
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer language={language} />
    </div>
  )
}
