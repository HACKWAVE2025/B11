"use client"

import { usePathname } from "next/navigation"
import { useLanguage } from "@/app/language-context"
import { useState } from "react"
import { X, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import Link from "next/link"

interface FooterProps {
  language?: string
}

export default function Footer({ language: propLanguage }: FooterProps) {
  const pathname = usePathname()
  const contextLanguage = useLanguage()
  const language = propLanguage || contextLanguage.language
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

  const content = {
    en: {
      aboutUs: "About Us",
      aboutDesc:
        "We are dedicated to providing comprehensive healthcare information and resources to help you make informed decisions about your health. Our mission is to empower individuals with knowledge and support for better health outcomes.",
      quickLinks: "Quick Links",
      home: "Home",
      medicalServices: "Medical Services",
      healthResources: "Health Resources",
      contactUs: "Contact Us",
      privacyPolicy: "Privacy Policy",
      patientServices: "Patient Services",
      reportReview: "Report Review",
      communitySuppport: "Community Support",
      bookAppointment: "Book Appointment",
      healthDiary: "Health Diary",
      faq: "FAQ",
      copyright:
        "© 2025 Healthcare Platform. All rights reserved. | Providing health information and resources for better living.",
    },
    es: {
      aboutUs: "Acerca de Nosotros",
      aboutDesc:
        "Estamos dedicados a proporcionar información y recursos de atención médica integral para ayudarlo a tomar decisiones informadas sobre su salud.",
      quickLinks: "Enlaces Rápidos",
      home: "Inicio",
      medicalServices: "Servicios Médicos",
      healthResources: "Recursos de Salud",
      contactUs: "Contáctenos",
      privacyPolicy: "Política de Privacidad",
      patientServices: "Servicios para Pacientes",
      reportReview: "Revisión de Informes",
      communitySuppport: "Apoyo Comunitario",
      bookAppointment: "Reservar Cita",
      healthDiary: "Diario de Salud",
      faq: "Preguntas Frecuentes",
      copyright: "© 2025 Plataforma de Atención Médica. Todos los derechos reservados.",
    },
    fr: {
      aboutUs: "À Propos de Nous",
      aboutDesc:
        "Nous nous engageons à fournir des informations et des ressources complètes en matière de soins de santé pour vous aider à prendre des décisions éclairées.",
      quickLinks: "Liens Rapides",
      home: "Accueil",
      medicalServices: "Services Médicaux",
      healthResources: "Ressources Santé",
      contactUs: "Nous Contacter",
      privacyPolicy: "Politique de Confidentialité",
      patientServices: "Services aux Patients",
      reportReview: "Examen des Rapports",
      communitySuppport: "Soutien Communautaire",
      bookAppointment: "Prendre un Rendez-vous",
      healthDiary: "Journal de Santé",
      faq: "FAQ",
      copyright: "© 2025 Plateforme de Soins de Santé. Tous droits réservés.",
    },
    de: {
      aboutUs: "Über Uns",
      aboutDesc:
        "Wir sind bestrebt, umfassende Gesundheitsinformationen und Ressourcen bereitzustellen, um Ihnen bei fundierten Entscheidungen über Ihre Gesundheit zu helfen.",
      quickLinks: "Schnelllinks",
      home: "Startseite",
      medicalServices: "Medizinische Dienstleistungen",
      healthResources: "Gesundheitsressourcen",
      contactUs: "Kontaktieren Sie Uns",
      privacyPolicy: "Datenschutzrichtlinie",
      patientServices: "Patientendienste",
      reportReview: "Berichtsprüfung",
      communitySuppport: "Gemeinschaftsunterstützung",
      bookAppointment: "Termin Buchen",
      healthDiary: "Gesundheitstagebuch",
      faq: "Häufig Gestellte Fragen",
      copyright: "© 2025 Gesundheitsplattform. Alle Rechte vorbehalten.",
    },
    pt: {
      aboutUs: "Sobre Nós",
      aboutDesc:
        "Estamos dedicados a fornecer informações e recursos abrangentes de saúde para ajudá-lo a tomar decisões informadas sobre sua saúde.",
      quickLinks: "Links Rápidos",
      home: "Início",
      medicalServices: "Serviços Médicos",
      healthResources: "Recursos de Saúde",
      contactUs: "Entre em Contato",
      privacyPolicy: "Política de Privacidade",
      patientServices: "Serviços ao Paciente",
      reportReview: "Revisão de Relatórios",
      communitySuppport: "Suporte Comunitário",
      bookAppointment: "Agendar Consulta",
      healthDiary: "Diário de Saúde",
      faq: "Perguntas Frequentes",
      copyright: "© 2025 Plataforma de Saúde. Todos os direitos reservados.",
    },
    it: {
      aboutUs: "Chi Siamo",
      aboutDesc:
        "Siamo dedicati a fornire informazioni e risorse sanitarie complete per aiutarti a prendere decisioni consapevoli sulla tua salute.",
      quickLinks: "Link Rapidi",
      home: "Home",
      medicalServices: "Servizi Medici",
      healthResources: "Risorse Sanitarie",
      contactUs: "Contattaci",
      privacyPolicy: "Politica sulla Privacy",
      patientServices: "Servizi per Pazienti",
      reportReview: "Revisione dei Rapporti",
      communitySuppport: "Supporto Comunitario",
      bookAppointment: "Prenota Appuntamento",
      healthDiary: "Diario Sanitario",
      faq: "Domande Frequenti",
      copyright: "© 2025 Piattaforma Sanitaria. Tutti i diritti riservati.",
    },
    zh: {
      aboutUs: "关于我们",
      aboutDesc:
        "我们致力于提供全面的医疗保健信息和资源，帮助您做出明智的健康决策。我们的使命是为个人提供知识和支持，以获得更好的健康成果。",
      quickLinks: "快速链接",
      home: "首页",
      medicalServices: "医疗服务",
      healthResources: "健康资源",
      contactUs: "联系我们",
      privacyPolicy: "隐私政策",
      patientServices: "患者服务",
      reportReview: "报告审查",
      communitySuppport: "社区支持",
      bookAppointment: "预约",
      healthDiary: "健康日记",
      faq: "常见问题",
      copyright: "© 2025 医疗保健平台。版权所有。",
    },
    ja: {
      aboutUs: "私たちについて",
      aboutDesc:
        "私たちは、あなたが健康について情報に基づいた決定を下すのに役立つ包括的なヘルスケア情報とリソースを提供することに専念しています。",
      quickLinks: "クイックリンク",
      home: "ホーム",
      medicalServices: "医療サービス",
      healthResources: "健康リソース",
      contactUs: "お問い合わせ",
      privacyPolicy: "プライバシーポリシー",
      patientServices: "患者サービス",
      reportReview: "レポートレビュー",
      communitySuppport: "コミュニティサポート",
      bookAppointment: "予約を取る",
      healthDiary: "健康日記",
      faq: "よくある質問",
      copyright: "© 2025 ヘルスケアプラットフォーム。著作権所有。",
    },
    ar: {
      aboutUs: "من نحن",
      aboutDesc: "نحن ملتزمون بتوفير معلومات وموارد شاملة للرعاية الصحية لمساعدتك على اتخاذ قرارات مستنيرة بشأن صحتك.",
      quickLinks: "روابط سريعة",
      home: "الصفحة الرئيسية",
      medicalServices: "الخدمات الطبية",
      healthResources: "موارد صحية",
      contactUs: "اتصل بنا",
      privacyPolicy: "سياسة الخصوصية",
      patientServices: "خدمات المرضى",
      reportReview: "مراجعة التقارير",
      communitySuppport: "دعم المجتمع",
      bookAppointment: "حجز موعد",
      healthDiary: "دفتر الصحة",
      faq: "الأسئلة الشائعة",
      copyright: "© 2025 منصة الرعاية الصحية. جميع الحقوق محفوظة.",
    },
  }

  const t = content[language as keyof typeof content] || content.en

  if (pathname !== "/") {
    return null
  }

  return (
    <>
      <footer className="bg-black text-white py-16 px-4 md:px-8 relative">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* About Us */}
            <div className="bg-amber-900 p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-white">{t.aboutUs}</h3>
              <p className="text-gray-200 leading-relaxed text-sm">{t.aboutDesc}</p>
            </div>

            {/* Quick Links */}
            <div className="bg-black p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-white">{t.quickLinks}</h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    {t.home}
                  </Link>
                </li>
                <li>
                  <Link href="/#medical-services" className="hover:text-white transition-colors">
                    {t.medicalServices}
                  </Link>
                </li>
                <li>
                  <Link href="/blogs" className="hover:text-white transition-colors">
                    {t.healthResources}
                  </Link>
                </li>
                <li>
                  <Link href="/chatbot" className="hover:text-white transition-colors">
                    {t.contactUs}
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t.privacyPolicy}
                  </a>
                </li>
              </ul>
            </div>

            {/* Patient Services */}
            <div className="bg-black p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-white">{t.patientServices}</h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="/ai-report-review" className="hover:text-white transition-colors">
                    {t.reportReview}
                  </Link>
                </li>
                <li>
                  <Link href="/chatbot" className="hover:text-white transition-colors">
                    {t.communitySuppport}
                  </Link>
                </li>
                <li>
                  <Link href="/video-consultation" className="hover:text-white transition-colors">
                    {t.bookAppointment}
                  </Link>
                </li>
                <li>
                  <Link href="/my-diary" className="hover:text-white transition-colors">
                    {t.healthDiary}
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t.faq}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-400 pt-8">
            <p className="text-center text-black text-sm font-bold">{t.copyright}</p>
          </div>
        </div>
      </footer>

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

      {/* Chatbot Dialog */}
      {chatOpen && (
        <div className="fixed bottom-32 right-8 w-96 h-96 bg-card border border-border rounded-lg shadow-xl flex flex-col z-40 animate-in fade-in-0 slide-in-from-bottom-4 duration-300">
          <div className="bg-primary text-white p-4 rounded-t-lg flex items-center justify-between">
            <h3 className="font-semibold">Health Assistant</h3>
            <button onClick={() => setChatOpen(false)} className="hover:bg-primary/80 p-1 rounded">
              <X size={20} />
            </button>
          </div>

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
