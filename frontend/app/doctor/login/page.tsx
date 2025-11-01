"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function DoctorLogin() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [language, setLanguage] = useState("en")
  const router = useRouter()

  const content = {
    en: {
      title: "Doctor Login",
      subtitle: "Manage your patients and consultations",
      email: "Email Address",
      password: "Password",
      login: "Login",
      signup: "Don't have an account? Sign up",
      forgotPassword: "Forgot password?",
    },
    es: {
      title: "Inicio de Sesión del Doctor",
      subtitle: "Gestiona tus pacientes y consultas",
      email: "Correo Electrónico",
      password: "Contraseña",
      login: "Iniciar Sesión",
      signup: "¿No tienes cuenta? Regístrate",
      forgotPassword: "¿Olvidaste tu contraseña?",
    },
    fr: {
      title: "Connexion Médecin",
      subtitle: "Gérez vos patients et consultations",
      email: "Adresse Email",
      password: "Mot de passe",
      login: "Connexion",
      signup: "Vous n'avez pas de compte? Inscrivez-vous",
      forgotPassword: "Mot de passe oublié?",
    },
  }

  const t = content[language as keyof typeof content]

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock login - in production, this would authenticate with a backend
    localStorage.setItem("doctorEmail", email)
    router.push("/doctor/dashboard")
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header language={language} setLanguage={setLanguage} />

      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <Card className="w-full max-w-md border-border">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-foreground">{t.title}</CardTitle>
            <CardDescription>{t.subtitle}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">
                  {t.email}
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="doctor@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-input border-border text-foreground"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="password" className="text-foreground">
                    {t.password}
                  </Label>
                  <Link href="#" className="text-sm text-primary hover:underline">
                    {t.forgotPassword}
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-input border-border text-foreground"
                />
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                {t.login}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-muted-foreground">{t.signup}</div>
          </CardContent>
        </Card>
      </main>

      <Footer language={language} />
    </div>
  )
}
