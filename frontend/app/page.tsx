"use client"
import { Card, CardContent } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useLanguage } from "@/app/language-context"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/app/auth-provider"
import {
  Heart,
  Bone,
  Brain,
  AlertCircle,
  Pill,
  Users,
  Zap,
  Stethoscope,
  Baby,
  Utensils,
  Scissors,
  X,
} from "lucide-react"

export default function Home() {
  const { language } = useLanguage()
  const router = useRouter()
  const { userEmail, isAuthenticated } = useAuth()
  const [selectedService, setSelectedService] = useState<string | null>(null)

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, router])

  const content = {
    en: {
      hero: "Your Health, Our Priority",
      heroDesc:
        "Comprehensive healthcare solutions at your fingertips. Upload reports, consult with community, and book appointments.",
      medicalServices: "Medical Services",
      cancerDetection: "Cancer Detection & Awareness",
      cancerDesc:
        "A significant health concern affecting millions worldwide. Understanding the importance of regular screenings, early detection, and preventive measures is crucial for better health outcomes.",
      understandingCancer: "Understanding Cancer Screening",
      diagnosticTech: "Diagnostic Technologies",
      treatmentApproaches: "Treatment Approaches",
      supportResources: "Support Resources",
      screeningDesc: "Regular screening can detect cancer early when treatment is most effective.",
      techDesc: "Advanced imaging and diagnostic tools including CT, MRI, and ultrasound.",
      treatmentDesc: "Multiple treatment options including surgery, chemotherapy, and radiation.",
      supportDesc: "Comprehensive support services and counseling resources available.",
      survivalRate: "Survival Rate",
      earlyDetection: "Early Detection",
      closeModal: "Close",
    },
    es: {
      hero: "Tu Salud, Nuestra Prioridad",
      heroDesc: "Soluciones de atención médica integral al alcance de tu mano.",
      medicalServices: "Servicios Médicos",
      cancerDetection: "Detección y Conciencia del Cáncer",
      cancerDesc: "Un problema de salud significativo que afecta a millones de personas en todo el mundo.",
      understandingCancer: "Entendiendo el Cáncer",
      diagnosticTech: "Tecnologías Diagnósticas",
      treatmentApproaches: "Enfoques de Tratamiento",
      supportResources: "Recursos de Apoyo",
      screeningDesc: "El cribado regular puede detectar el cáncer temprano.",
      techDesc: "Herramientas diagnósticas avanzadas incluyendo CT, MRI y ultrasonido.",
      treatmentDesc: "Múltiples opciones de tratamiento incluyendo la cirugía, la quimioterapia y la radioterapia.",
      supportDesc: "Servicios de apoyo integral y recursos de asesoramiento disponibles.",
      survivalRate: "Tasa de Supervivencia",
      earlyDetection: "Detección Précoce",
      closeModal: "Cerrar",
    },
    fr: {
      hero: "Votre Santé, Notre Priorité",
      heroDesc: "Solutions de soins de santé complètes à votre portée.",
      medicalServices: "Services Médicaux",
      cancerDetection: "Dépistage et Sensibilisation au Cancer",
      cancerDesc: "Un problème de santé important affectant des millions de personnes dans le monde.",
      understandingCancer: "Comprendre le Dépistage du Cancer",
      diagnosticTech: "Technologies Diagnostiques",
      treatmentApproaches: "Approches de Traitement",
      supportResources: "Ressources de Soutien",
      screeningDesc: "Le dépistage régulier peut détecter le cancer tôt.",
      techDesc: "Outils diagnostiques avancés incluant CT, IRM et échographie.",
      treatmentDesc: "Plusieurs options de traitement incluant la chirurgie, la chimiothérapie et la radiothérapie.",
      supportDesc: "Services de soutien complets et ressources de conseil disponibles.",
      survivalRate: "Taux de Survie",
      earlyDetection: "Détection Précoce",
      closeModal: "Fermer",
    },
    de: {
      hero: "Ihre Gesundheit, Unsere Priorität",
      heroDesc: "Umfassende Gesundheitslösungen in Ihrer Reichweite.",
      medicalServices: "Medizinische Dienstleistungen",
      cancerDetection: "Krebserkennung und Bewusstsein",
      cancerDesc: "Ein erhebliches Gesundheitsproblem, das Millionen von Menschen weltweit betrifft.",
      understandingCancer: "Krebsvorsorge verstehen",
      diagnosticTech: "Diagnostische Technologien",
      treatmentApproaches: "Behandlungsansätze",
      supportResources: "Unterstützungsressourcen",
      screeningDesc: "Regelmäßige Vorsorge kann Krebs früh erkennen.",
      techDesc: "Fortschrittliche Diagnosetools einschließlich CT, MRT und Ultraschall.",
      treatmentDesc: "Mehrere Behandlungsmöglichkeiten einschließlich Chirurgie, Chemotherapie und Strahlentherapie.",
      supportDesc: "Umfassende Unterstützungsdienste und Beratungsressourcen verfügbar.",
      survivalRate: "Überlebensrate",
      earlyDetection: "Früherkennung",
      closeModal: "Schließen",
    },
    pt: {
      hero: "Sua Saúde, Nossa Prioridade",
      heroDesc: "Soluções abrangentes de saúde ao seu alcance.",
      medicalServices: "Serviços Médicos",
      cancerDetection: "Detecção e Conscientização do Câncer",
      cancerDesc: "Um problema de saúde significativo que afeta milhões de pessoas em todo o mundo.",
      understandingCancer: "Entendendo a Triagem do Câncer",
      diagnosticTech: "Tecnologias Diagnósticas",
      treatmentApproaches: "Abordagens de Tratamento",
      supportResources: "Recursos de Apoio",
      screeningDesc: "A triagem regular pode detectar o câncer cedo.",
      techDesc: "Ferramentas diagnósticas avançadas incluindo TC, RM e ultrassom.",
      treatmentDesc: "Múltiplas opções de tratamento incluindo cirurgia, quimioterapia e radioterapia.",
      supportDesc: "Serviços de apoio abrangentes e recursos de aconselhamento disponíveis.",
      survivalRate: "Taxa de Sobrevivência",
      earlyDetection: "Detecção Precoce",
      closeModal: "Fechar",
    },
    it: {
      hero: "La Tua Salute, La Nostra Priorità",
      heroDesc: "Soluzioni sanitarie complete a portata di mano.",
      medicalServices: "Servizi Medici",
      cancerDetection: "Rilevamento e Consapevolezza del Cancro",
      cancerDesc: "Un problema di salute significativo che colpisce milioni di persone in tutto il mondo.",
      understandingCancer: "Comprendere lo Screening del Cancro",
      diagnosticTech: "Tecnologie Diagnostiche",
      treatmentApproaches: "Approcci al Trattamento",
      supportResources: "Risorse di Supporto",
      screeningDesc: "Lo screening regolare può rilevare il cancro precocemente.",
      techDesc: "Strumenti diagnostici avanzati inclusi TC, RM e ultrasuoni.",
      treatmentDesc: "Molteplici opzioni di trattamento inclusi chirurgia, chemioterapia e radioterapia.",
      supportDesc: "Servizi di supporto completi e risorse di consulenza disponibili.",
      survivalRate: "Tasso di Sopravvivenza",
      earlyDetection: "Rilevamento Precoce",
      closeModal: "Chiudi",
    },
    zh: {
      hero: "您的健康，我们的优先事项",
      heroDesc: "全面的医疗保健解决方案触手可及。",
      medicalServices: "医疗服务",
      cancerDetection: "癌症检测和意识",
      cancerDesc: "影响全球数百万人的重大健康问题。",
      understandingCancer: "了解癌症筛查",
      diagnosticTech: "诊断技术",
      treatmentApproaches: "治疗方法",
      supportResources: "支持资源",
      screeningDesc: "定期筛查可以早期发现癌症。",
      techDesc: "先进的诊断工具，包括CT、MRI和超声波。",
      treatmentDesc: "多种治疗选择，包括手术、化疗和放疗。",
      supportDesc: "提供全面的支持服务和咨询资源。",
      survivalRate: "生存率",
      earlyDetection: "早期发现",
      closeModal: "关闭",
    },
    ja: {
      hero: "あなたの健康、私たちの優先事項",
      heroDesc: "包括的なヘルスケアソリューションが手の届くところに。",
      medicalServices: "医療サービス",
      cancerDetection: "がん検出と認識",
      cancerDesc: "世界中の何百万人にも影響を与える重大な健康問題。",
      understandingCancer: "がん検診を理解する",
      diagnosticTech: "診断技術",
      treatmentApproaches: "治療アプローチ",
      supportResources: "サポートリソース",
      screeningDesc: "定期的なスクリーニングでがんを早期に発見できます。",
      techDesc: "CT、MRI、超音波を含む高度な診断ツール。",
      treatmentDesc: "手術、化学療法、放射線療法を含む複数の治療選択肢。",
      supportDesc: "包括的なサポートサービスとカウンセリングリソースが利用可能。",
      survivalRate: "生存率",
      earlyDetection: "早期発見",
      closeModal: "閉じる",
    },
    ar: {
      hero: "صحتك، أولويتنا",
      heroDesc: "حلول الرعاية الصحية الشاملة في متناول يدك.",
      medicalServices: "الخدمات الطبية",
      cancerDetection: "الكشف عن السرطان والوعي به",
      cancerDesc: "مشكلة صحية كبيرة تؤثر على ملايين الأشخاص في جميع أنحاء العالم.",
      understandingCancer: "فهم فحص السرطان",
      diagnosticTech: "التقنيات التشخيصية",
      treatmentApproaches: "نهج العلاج",
      supportResources: "موارد الدعم",
      screeningDesc: "يمكن للفحص المنتظم اكتشاف السرطان مبكراً.",
      techDesc: "أدوات تشخيصية متقدمة تشمل التصوير المقطعي والرنين المغناطيسي والموجات فوق الصوتية.",
      treatmentDesc: "خيارات علاجية متعددة تشمل الجراحة والعلاج الكيميائي والعلاج الإشعاعي.",
      supportDesc: "خدمات الدعم الشاملة وموارد الاستشارة متاحة.",
      survivalRate: "معدل البقاء",
      earlyDetection: "الكشف المبكر",
      closeModal: "إغلاق",
    },
  }

  const t = content[language as keyof typeof content]

  const services = [
    {
      icon: Heart,
      name: "Cardiology",
      overview:
        "Cardiology is a branch of medicine that focuses on the diagnosis and treatment of heart and cardiovascular diseases. Cardiologists are trained to manage conditions affecting the heart, arteries, and veins. This specialty encompasses both preventive care and treatment of acute and chronic cardiovascular conditions.",
      keyPoints: [
        "Deals with heart disease, hypertension, and arrhythmias",
        "Includes diagnostic imaging and monitoring techniques",
        "Focuses on prevention and lifestyle management",
        "Treats conditions affecting blood vessels and circulation",
      ],
    },
    {
      icon: Bone,
      name: "Orthopedics",
      overview:
        "Orthopedics is the medical specialty dealing with the diagnosis, treatment, and prevention of disorders and injuries of the musculoskeletal system. This includes bones, joints, ligaments, tendons, and muscles. Orthopedic surgeons perform both surgical and non-surgical treatments.",
      keyPoints: [
        "Treats fractures, sprains, and joint injuries",
        "Performs joint replacement and arthroscopic surgery",
        "Manages sports-related injuries and rehabilitation",
        "Addresses degenerative joint diseases and arthritis",
      ],
    },
    {
      icon: Brain,
      name: "Neurology",
      overview:
        "Neurology is the medical specialty concerned with the diagnosis and treatment of disorders of the nervous system. This includes the brain, spinal cord, and peripheral nerves. Neurologists treat conditions ranging from common headaches to complex neurological disorders.",
      keyPoints: [
        "Diagnoses and treats neurological disorders",
        "Manages stroke, epilepsy, and Parkinson's disease",
        "Provides treatment for migraines and headaches",
        "Specializes in neurodegenerative diseases",
      ],
    },
    {
      icon: AlertCircle,
      name: "Emergency Medicine",
      overview:
        "Emergency Medicine is the medical specialty dedicated to the diagnosis and treatment of acute illnesses and injuries. Emergency physicians provide immediate care for life-threatening conditions and stabilize patients for further treatment.",
      keyPoints: [
        "Provides immediate care for acute conditions",
        "Manages trauma and critical injuries",
        "Stabilizes patients for transfer to specialists",
        "Available 24/7 for emergency situations",
      ],
    },
    {
      icon: Pill,
      name: "Oncology",
      overview:
        "Oncology is the medical specialty focused on the diagnosis, treatment, and management of cancer. Oncologists work with patients to develop comprehensive treatment plans that may include surgery, chemotherapy, radiation, and immunotherapy.",
      keyPoints: [
        "Diagnoses and stages various types of cancer",
        "Develops personalized treatment plans",
        "Manages chemotherapy and radiation therapy",
        "Provides supportive care and survivorship programs",
      ],
    },
    {
      icon: Zap,
      name: "Physiotherapy",
      overview:
        "Physiotherapy is a healthcare discipline that uses physical methods to promote healing and restore function. Physiotherapists help patients recover from injuries, manage chronic conditions, and improve mobility and strength.",
      keyPoints: [
        "Treats musculoskeletal injuries and pain",
        "Provides rehabilitation after surgery",
        "Improves mobility and functional capacity",
        "Uses exercise, manual therapy, and modalities",
      ],
    },
    {
      icon: Users,
      name: "Gynaecology",
      overview:
        "Gynaecology is the medical specialty dealing with the health of the female reproductive system. Gynaecologists provide preventive care, diagnosis, and treatment of conditions affecting women's health.",
      keyPoints: [
        "Provides reproductive health care and family planning",
        "Manages pregnancy and childbirth",
        "Treats gynecological disorders and infections",
        "Offers preventive screening and health education",
      ],
    },
    {
      icon: Baby,
      name: "Pediatrics",
      overview:
        "Pediatrics is the medical specialty focused on the health and medical care of infants, children, and adolescents. Pediatricians provide preventive care, diagnosis, and treatment of childhood diseases and developmental issues.",
      keyPoints: [
        "Provides preventive care and vaccinations",
        "Manages acute and chronic childhood illnesses",
        "Monitors growth and developmental milestones",
        "Addresses behavioral and developmental concerns",
      ],
    },
    {
      icon: Utensils,
      name: "Gastroenterology",
      overview:
        "Gastroenterology is the medical specialty dealing with the digestive system and gastrointestinal disorders. Gastroenterologists diagnose and treat conditions affecting the stomach, intestines, liver, and pancreas.",
      keyPoints: [
        "Diagnoses and treats digestive disorders",
        "Performs endoscopy and colonoscopy procedures",
        "Manages liver disease and hepatitis",
        "Treats inflammatory bowel diseases",
      ],
    },
    {
      icon: Stethoscope,
      name: "Internal Medicine",
      overview:
        "Internal Medicine is the medical specialty focused on the diagnosis and treatment of adult diseases. Internal medicine physicians provide comprehensive care for a wide range of conditions and manage chronic diseases.",
      keyPoints: [
        "Provides comprehensive adult health care",
        "Manages chronic diseases and conditions",
        "Coordinates care with specialists",
        "Focuses on preventive medicine and wellness",
      ],
    },
    {
      icon: Scissors,
      name: "General Surgery",
      overview:
        "General Surgery is the medical specialty dealing with surgical treatment of diseases, injuries, and deformities. General surgeons perform a wide range of surgical procedures on various body systems.",
      keyPoints: [
        "Performs abdominal and emergency surgeries",
        "Treats surgical emergencies and trauma",
        "Manages surgical complications",
        "Provides pre- and post-operative care",
      ],
    },
    {
      icon: Stethoscope,
      name: "Dermatology",
      overview:
        "Dermatology is the medical specialty focused on the diagnosis and treatment of skin, hair, and nail disorders. Dermatologists provide both medical and surgical treatments for various skin conditions.",
      keyPoints: [
        "Treats acne, eczema, psoriasis, and skin infections",
        "Performs cosmetic procedures and laser treatments",
        "Manages skin cancer and melanoma",
        "Provides preventive care and skin health advice",
      ],
    },
  ]

  const cancerChecks = [
    { title: t.understandingCancer, desc: t.screeningDesc },
    { title: t.diagnosticTech, desc: t.techDesc },
    { title: t.treatmentApproaches, desc: t.treatmentDesc },
    { title: t.supportResources, desc: t.supportDesc },
  ]

  const selectedServiceData = services.find((s) => s.name === selectedService)

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section with Background Image */}
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{
              backgroundImage: "url(/medical-bg.jpg)",
            }}
          />

          <div className="relative z-10">
            {/* Hero Content */}
            <div className="py-16 px-4 md:px-8 text-center bg-gradient-to-b from-secondary/20 to-transparent">
              <div className="max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">{t.hero}</h1>
                <p className="text-lg text-muted-foreground mb-10 text-balance">{t.heroDesc}</p>
              </div>
            </div>

            {/* White Pill Buttons Section */}
            <div className="py-12 px-4 md:px-8 text-center">
              <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => router.push("/ai-report-review")}
                  className="px-8 py-3 bg-white border-2 border-foreground rounded-full font-semibold text-foreground hover:bg-foreground hover:text-white transition-all duration-300"
                >
                  AI-Powered Analysis
                </button>
                <button
                  onClick={() => router.push("/video-consultation")}
                  className="px-8 py-3 bg-white border-2 border-foreground rounded-full font-semibold text-foreground hover:bg-foreground hover:text-white transition-all duration-300"
                >
                  Video Consultation
                </button>
                <button
                  onClick={() => router.push("/chatbot")}
                  className="px-8 py-3 bg-white border-2 border-foreground rounded-full font-semibold text-foreground hover:bg-foreground hover:text-white transition-all duration-300"
                >
                  Chatbot
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Medical Services Grid */}
        <section className="py-20 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-foreground">{t.medicalServices}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {services.map((service, i) => {
                const Icon = service.icon
                return (
                  <Card
                    key={i}
                    className="border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer bg-white"
                    onClick={() => setSelectedService(service.name)}
                  >
                    <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                      <Icon className="w-8 h-8 text-amber-800" />
                      <p className="font-semibold text-amber-900 text-sm">{service.name}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {selectedService && selectedServiceData && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="max-w-2xl w-full max-h-96 overflow-y-auto">
              <div className="bg-amber-100 text-amber-900 p-6 flex items-center justify-between sticky top-0">
                <div className="flex items-center gap-3">
                  {selectedServiceData.icon && <selectedServiceData.icon className="w-8 h-8" />}
                  <h3 className="text-2xl font-bold">{selectedService}</h3>
                </div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="hover:bg-amber-200 p-1 rounded transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Content */}
              <CardContent className="p-6 space-y-6">
                <div>
                  <h4 className="text-xl font-bold text-amber-800 mb-3">Overview</h4>
                  <p className="text-muted-foreground leading-relaxed">{selectedServiceData.overview}</p>
                </div>

                {/* Key Points Section */}
                <div>
                  <h4 className="text-xl font-bold text-amber-800 mb-3">Key Points</h4>
                  <ul className="space-y-2">
                    {selectedServiceData.keyPoints.map((point, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="text-amber-800 font-bold">•</span>
                        <span className="text-muted-foreground">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Cancer Detection Section */}
        <section className="py-20 px-4 md:px-8 bg-secondary/10">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-foreground">{t.cancerDetection}</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="rounded-lg overflow-hidden h-96">
                <img
                  src="/healthcare-professionals-doctors-nurses-medical-te.jpg"
                  alt="Healthcare professionals providing cancer detection services"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Checklist */}
              <div className="space-y-6">
                <p className="text-muted-foreground text-lg">{t.cancerDesc}</p>
                <div className="space-y-4">
                  {cancerChecks.map((check, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-white text-sm font-bold">✓</span>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{check.title}</p>
                        <p className="text-muted-foreground text-sm">{check.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <Card className="border-border p-4 text-center">
                    <p className="text-3xl font-bold text-primary">90%</p>
                    <p className="text-sm text-muted-foreground">{t.survivalRate}</p>
                  </Card>
                  <Card className="border-border p-4 text-center">
                    <p className="text-3xl font-bold text-primary">1 in 5</p>
                    <p className="text-sm text-muted-foreground">{t.earlyDetection}</p>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
