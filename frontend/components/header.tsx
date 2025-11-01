"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, Globe, X, Menu, LogOut } from "lucide-react"
import { useLanguage } from "@/app/language-context"
import { useAuth } from "@/app/auth-provider"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

interface HeaderProps {
  language?: string
  setLanguage?: (lang: string) => void
}

export default function Header({ language: propLanguage, setLanguage: propSetLanguage }: HeaderProps) {
  const contextLanguage = useLanguage()
  const language = propLanguage || contextLanguage.language
  const setLanguage = propSetLanguage || contextLanguage.setLanguage
  const { userEmail, logout } = useAuth()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const languages = [
    { code: "en", name: "English" },
    { code: "es", name: "Español" },
    { code: "fr", name: "Français" },
    { code: "de", name: "Deutsch" },
    { code: "pt", name: "Português" },
    { code: "it", name: "Italiano" },
    { code: "zh", name: "中文" },
    { code: "ja", name: "日本語" },
    { code: "ar", name: "العربية" },
  ]

  const content = {
    en: {
      home: "Home",
      services: "Services",
      portfolio: "Portfolio",
      blogs: "Blogs",
      myDiary: "My Diary",
      dietPlan: "Diet Plan Generator",
      patientPortal: "Patient Portal",
      doctorPortal: "Doctor Portal",
      login: "Login",
      search: "Search...",
    },
    es: {
      home: "Inicio",
      services: "Servicios",
      portfolio: "Portafolio",
      blogs: "Blogs",
      myDiary: "Mi Diario",
      dietPlan: "Generador de Plan de Dieta",
      patientPortal: "Portal del Paciente",
      doctorPortal: "Portal del Doctor",
      login: "Iniciar Sesión",
      search: "Buscar...",
    },
    fr: {
      home: "Accueil",
      services: "Services",
      portfolio: "Portefeuille",
      blogs: "Blogs",
      myDiary: "Mon Journal",
      dietPlan: "Générateur de Plan Alimentaire",
      patientPortal: "Portail Patient",
      doctorPortal: "Portail Médecin",
      login: "Connexion",
      search: "Rechercher...",
    },
    de: {
      home: "Startseite",
      services: "Dienstleistungen",
      portfolio: "Portfolio",
      blogs: "Blogs",
      myDiary: "Mein Tagebuch",
      dietPlan: "Ernährungsplaner",
      patientPortal: "Patientenportal",
      doctorPortal: "Arztportal",
      login: "Anmelden",
      search: "Suchen...",
    },
    pt: {
      home: "Início",
      services: "Serviços",
      portfolio: "Portfólio",
      blogs: "Blogs",
      myDiary: "Meu Diário",
      dietPlan: "Gerador de Plano de Dieta",
      patientPortal: "Portal do Paciente",
      doctorPortal: "Portal do Médico",
      login: "Entrar",
      search: "Pesquisar...",
    },
    it: {
      home: "Home",
      services: "Servizi",
      portfolio: "Portfolio",
      blogs: "Blogs",
      myDiary: "Il Mio Diario",
      dietPlan: "Generatore di Piani Alimentari",
      patientPortal: "Portale del Paziente",
      doctorPortal: "Portale del Medico",
      login: "Accedi",
      search: "Cerca...",
    },
    zh: {
      home: "首页",
      services: "服务",
      portfolio: "作品集",
      blogs: "博客",
      myDiary: "我的日记",
      dietPlan: "饮食计划生成器",
      patientPortal: "患者门户",
      doctorPortal: "医生门户",
      login: "登录",
      search: "搜索...",
    },
    ja: {
      home: "ホーム",
      services: "サービス",
      portfolio: "ポートフォリオ",
      blogs: "ブログ",
      myDiary: "私の日記",
      dietPlan: "食事計画ジェネレーター",
      patientPortal: "患者ポータル",
      doctorPortal: "医師ポータル",
      login: "ログイン",
      search: "検索...",
    },
    ar: {
      home: "الصفحة الرئيسية",
      services: "الخدمات",
      portfolio: "الورقة الذاتية",
      blogs: "المدونات",
      myDiary: "دفتر اليومي الخاص بي",
      dietPlan: "مولد خطة النظام الغذائي",
      patientPortal: "بوابة المريض",
      doctorPortal: "بوابة الطبيب",
      login: "تسجيل الدخول",
      search: "بحث...",
    },
  }

  const t = content[language as keyof typeof content]

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors">
          elixir
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          <Link href="/bulk-upload" className="text-foreground hover:text-primary transition-colors text-sm">
            {t.portfolio}
          </Link>
          <Link href="/blogs" className="text-foreground hover:text-primary transition-colors text-sm">
            {t.blogs}
          </Link>
          <Link href="/my-diary" className="text-foreground hover:text-primary transition-colors text-sm">
            {t.myDiary}
          </Link>
          <Link href="/diet-plan" className="text-foreground hover:text-primary transition-colors text-sm">
            {t.dietPlan}
          </Link>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <div className="relative">
            {searchOpen ? (
              <div className="flex items-center gap-2 bg-secondary rounded-lg px-3 py-2">
                <Input
                  placeholder={t.search}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border-0 bg-transparent focus:outline-none w-48"
                  autoFocus
                />
                <button
                  onClick={() => {
                    setSearchOpen(false)
                    setSearchQuery("")
                  }}
                  className="p-1 hover:bg-muted rounded"
                >
                  <X size={18} className="text-foreground" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 hover:bg-secondary rounded-lg transition-colors"
              >
                <Search size={20} className="text-foreground" />
              </button>
            )}
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2">
                <Globe size={18} />
                {language.toUpperCase()}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={language === lang.code ? "bg-primary/10" : ""}
                >
                  {lang.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {userEmail ? (
            <div className="hidden md:flex items-center gap-3">
              <span className="text-sm text-muted-foreground">{userEmail}</span>
              <Button
                size="sm"
                variant="outline"
                onClick={logout}
                className="gap-2"
              >
                <LogOut size={16} />
                Logout
              </Button>
            </div>
          ) : (
            <Link href="/login" className="hidden md:block">
              <Button size="sm" className="bg-primary hover:bg-primary/90 transition-colors">
                {t.login}
              </Button>
            </Link>
          )}

          {/* Mobile Menu Button */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="lg:hidden">
                <Menu size={24} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64 bg-card">
              <nav className="flex flex-col gap-4 mt-8">
                <Link
                  href="/bulk-upload"
                  className="text-foreground hover:text-primary transition-colors text-base py-2 px-4 hover:bg-secondary rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.portfolio}
                </Link>
                <Link
                  href="/blogs"
                  className="text-foreground hover:text-primary transition-colors text-base py-2 px-4 hover:bg-secondary rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.blogs}
                </Link>
                <Link
                  href="/my-diary"
                  className="text-foreground hover:text-primary transition-colors text-base py-2 px-4 hover:bg-secondary rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.myDiary}
                </Link>
                <Link
                  href="/diet-plan"
                  className="text-foreground hover:text-primary transition-colors text-base py-2 px-4 hover:bg-secondary rounded-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.dietPlan}
                </Link>
                {userEmail ? (
                  <div className="mt-4 space-y-2">
                    <div className="px-4 py-2 text-sm text-muted-foreground border-b">
                      {userEmail}
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        logout()
                        setMobileMenuOpen(false)
                      }}
                      className="w-full gap-2"
                    >
                      <LogOut size={16} />
                      Logout
                    </Button>
                  </div>
                ) : (
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                    <Button size="sm" className="w-full bg-primary hover:bg-primary/90 transition-colors mt-4">
                      {t.login}
                    </Button>
                  </Link>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
