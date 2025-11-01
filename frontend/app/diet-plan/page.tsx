"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/app/language-context"
import { useAuth } from "@/app/auth-provider"
import { useRouter } from "next/navigation"
import { Upload, File, X, Loader2 } from "lucide-react"
import Link from "next/link"

export default function DietPlanPage() {
  const { language } = useLanguage()
  const { isAuthenticated } = useAuth()
  const router = useRouter()
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, router])
  const [plan, setPlan] = useState<{
    totalNutrition: { calories: number; protein: number; carbs: number; fat: number }
    meals: Array<{
      name: string
      total: number
      recipes: Array<{
        name: string
        time: string
        servings: number
        calories: number
        protein: number
        carbs: number
        fat: number
      }>
    }>
  } | null>(null)
  const [bloodReportFile, setBloodReportFile] = useState<File | null>(null)
  const [selectedDiet, setSelectedDiet] = useState("Flexible Dieting")
  const [dietaryPreferences, setDietaryPreferences] = useState("I don't have any")
  const [calories, setCalories] = useState("2000")
  const [meals, setMeals] = useState("3")
  const [snacks, setSnacks] = useState("2")
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [formData, setFormData] = useState({
    age: "",
    weight: "",
    height: "",
    activityLevel: "moderate",
    dietaryRestrictions: "",
    goals: "",
  })

  const content = {
    en: {
      title: "Automatic Meal Planner",
      subtitle:
        "Use Our Meal Plan Generator to Create Free Diet Plans for Weight Loss, Weight Gain or Simply for Healthy Meal Ideas.",
      uploadReport: "Upload Blood Report",
      personalInfo: "Personal Information",
      age: "Age",
      weight: "Weight (kg)",
      height: "Height (cm)",
      activityLevel: "Activity Level",
      dietaryRestrictions: "Dietary Restrictions",
      goals: "Health Goals",
      generate: "CREATE MEAL PLAN",
      generating: "Generating...",
      samplePlan: "Your Personalized Diet Plan",
      placeholder: "Enter information...",
      dragDrop: "Drag and drop blood report here",
      supportedFormats: "Supported formats: PDF, JPG, PNG",
      selectFile: "Select File",
      remove: "Remove",
      calories: "CALORIES",
      notSure: "NOT SURE?",
      calculator: "Calculator",
      dietType: "DIET TYPE:",
      dietaryPreferences: "DIETARY PREFERENCES:",
      logIn: "Log in to edit",
      numberMeals: "NUMBER OF MEALS:",
      numberSnacks: "NUMBER OF SNACKS:",
      backHome: "Back to Home",
    },
    es: {
      title: "Planificador Automático de Comidas",
      subtitle: "Usa nuestro generador de planes de dieta para crear planes de dieta gratuitos",
      uploadReport: "Cargar Análisis de Sangre",
      personalInfo: "Información Personal",
      age: "Edad",
      weight: "Peso (kg)",
      height: "Altura (cm)",
      activityLevel: "Nivel de Actividad",
      dietaryRestrictions: "Restricciones Dietéticas",
      goals: "Objetivos de Salud",
      generate: "CREAR PLAN DE COMIDAS",
      generating: "Generando...",
      samplePlan: "Tu Plan de Dieta Personalizado",
      placeholder: "Ingresa información...",
      dragDrop: "Arrastra y suelta el análisis de sangre aquí",
      supportedFormats: "Formatos soportados: PDF, JPG, PNG",
      selectFile: "Seleccionar Archivo",
      remove: "Eliminar",
      calories: "CALORÍAS",
      notSure: "¿NO ESTÁS SEGURO?",
      calculator: "Calculadora",
      dietType: "TIPO DE DIETA:",
      dietaryPreferences: "PREFERENCIAS DIETÉTICAS:",
      logIn: "Inicia sesión para editar",
      numberMeals: "NÚMERO DE COMIDAS:",
      numberSnacks: "NÚMERO DE REFRIGERIOS:",
      backHome: "Volver a Inicio",
    },
    fr: {
      title: "Planificateur de Repas Automatique",
      subtitle: "Utilisez notre générateur de plans alimentaires pour créer des plans gratuits",
      uploadReport: "Télécharger Analyse de Sang",
      personalInfo: "Informations Personnelles",
      age: "Âge",
      weight: "Poids (kg)",
      height: "Taille (cm)",
      activityLevel: "Niveau d'Activité",
      dietaryRestrictions: "Restrictions Alimentaires",
      goals: "Objectifs de Santé",
      generate: "CRÉER UN PLAN DE REPAS",
      generating: "Génération en cours...",
      samplePlan: "Votre Plan Alimentaire Personnalisé",
      placeholder: "Entrez les informations...",
      dragDrop: "Glissez-déposez l'analyse de sang ici",
      supportedFormats: "Formats supportés: PDF, JPG, PNG",
      selectFile: "Sélectionner un Fichier",
      remove: "Supprimer",
      calories: "CALORIES",
      notSure: "PAS SÛR?",
      calculator: "Calculatrice",
      dietType: "TYPE DE RÉGIME:",
      dietaryPreferences: "PRÉFÉRENCES ALIMENTAIRES:",
      logIn: "Connectez-vous pour modifier",
      numberMeals: "NOMBRE DE REPAS:",
      numberSnacks: "NOMBRE DE COLLATIONS:",
      backHome: "Retour à l'Accueil",
    },
    de: {
      title: "Automatischer Mahlzeitenplaner",
      subtitle: "Verwenden Sie unseren Mahlzeitengenerator, um kostenlose Diätpläne zu erstellen",
      uploadReport: "Blutbericht hochladen",
      personalInfo: "Persönliche Informationen",
      age: "Alter",
      weight: "Gewicht (kg)",
      height: "Größe (cm)",
      activityLevel: "Aktivitätsniveau",
      dietaryRestrictions: "Diätetische Einschränkungen",
      goals: "Gesundheitsziele",
      generate: "MAHLZEITENPLAN ERSTELLEN",
      generating: "Wird generiert...",
      samplePlan: "Ihr personalisierter Diätplan",
      placeholder: "Informationen eingeben...",
      dragDrop: "Blutbericht hier ablegen",
      supportedFormats: "Unterstützte Formate: PDF, JPG, PNG",
      selectFile: "Datei auswählen",
      remove: "Entfernen",
      calories: "KALORIEN",
      notSure: "NICHT SICHER?",
      calculator: "Rechner",
      dietType: "DIÄTTYP:",
      dietaryPreferences: "ERNÄHRUNGSPRÄFERENZEN:",
      logIn: "Melden Sie sich an, um zu bearbeiten",
      numberMeals: "ANZAHL DER MAHLZEITEN:",
      numberSnacks: "ANZAHL DER SNACKS:",
      backHome: "Zurück zur Startseite",
    },
    pt: {
      title: "Planejador Automático de Refeições",
      subtitle: "Use nosso gerador de planos de dieta para criar planos de dieta gratuitos",
      uploadReport: "Carregar Relatório de Sangue",
      personalInfo: "Informações Pessoais",
      age: "Idade",
      weight: "Peso (kg)",
      height: "Altura (cm)",
      activityLevel: "Nível de Atividade",
      dietaryRestrictions: "Restrições Dietéticas",
      goals: "Objetivos de Saúde",
      generate: "CRIAR PLANO DE REFEIÇÕES",
      generating: "Gerando...",
      samplePlan: "Seu Plano de Dieta Personalizado",
      placeholder: "Digite as informações...",
      dragDrop: "Arraste e solte o relatório de sangue aqui",
      supportedFormats: "Formatos suportados: PDF, JPG, PNG",
      selectFile: "Selecionar Arquivo",
      remove: "Remover",
      calories: "CALORIAS",
      notSure: "NÃO TEM CERTEZA?",
      calculator: "Calculadora",
      dietType: "TIPO DE DIETA:",
      dietaryPreferences: "PREFERÊNCIAS DIETÉTICAS:",
      logIn: "Faça login para editar",
      numberMeals: "NÚMERO DE REFEIÇÕES:",
      numberSnacks: "NÚMERO DE LANCHES:",
      backHome: "Voltar para Início",
    },
    it: {
      title: "Pianificatore Automatico dei Pasti",
      subtitle: "Usa il nostro generatore di piani dietetici per creare piani dietetici gratuiti",
      uploadReport: "Carica Rapporto Sangue",
      personalInfo: "Informazioni Personali",
      age: "Età",
      weight: "Peso (kg)",
      height: "Altezza (cm)",
      activityLevel: "Livello di Attività",
      dietaryRestrictions: "Restrizioni Dietetiche",
      goals: "Obiettivi di Salute",
      generate: "CREA PIANO PASTI",
      generating: "Generazione in corso...",
      samplePlan: "Il Tuo Piano Dietetico Personalizzato",
      placeholder: "Inserisci le informazioni...",
      dragDrop: "Trascina e rilascia il rapporto del sangue qui",
      supportedFormats: "Formati supportati: PDF, JPG, PNG",
      selectFile: "Seleziona File",
      remove: "Rimuovi",
      calories: "CALORIE",
      notSure: "NON SEI SICURO?",
      calculator: "Calcolatrice",
      dietType: "TIPO DI DIETA:",
      dietaryPreferences: "PREFERENZE DIETETICHE:",
      logIn: "Accedi per modificare",
      numberMeals: "NUMERO DI PASTI:",
      numberSnacks: "NUMERO DI SNACK:",
      backHome: "Torna alla Home",
    },
    zh: {
      title: "自动餐饮计划器",
      subtitle: "使用我们的餐饮计划生成器创建免费饮食计划",
      uploadReport: "上传血液报告",
      personalInfo: "个人信息",
      age: "年龄",
      weight: "体重（公斤）",
      height: "身高（厘米）",
      activityLevel: "活动水平",
      dietaryRestrictions: "饮食限制",
      goals: "健康目标",
      generate: "创建餐饮计划",
      generating: "生成中...",
      samplePlan: "您的个性化饮食计划",
      placeholder: "输入信息...",
      dragDrop: "将血液报告拖放到此处",
      supportedFormats: "支持的格式：PDF、JPG、PNG",
      selectFile: "选择文件",
      remove: "移除",
      calories: "卡路里",
      notSure: "不确定？",
      calculator: "计算器",
      dietType: "饮食类型：",
      dietaryPreferences: "饮食偏好：",
      logIn: "登录以编辑",
      numberMeals: "餐数：",
      numberSnacks: "零食数：",
      backHome: "返回首页",
    },
    ja: {
      title: "自動食事プランナー",
      subtitle: "食事計画ジェネレーターを使用して無料の食事計画を作成します",
      uploadReport: "血液検査報告書をアップロード",
      personalInfo: "個人情報",
      age: "年齢",
      weight: "体重（kg）",
      height: "身長（cm）",
      activityLevel: "活動レベル",
      dietaryRestrictions: "食事制限",
      goals: "健康目標",
      generate: "食事計画を作成",
      generating: "生成中...",
      samplePlan: "あなたのパーソナライズされた食事計画",
      placeholder: "情報を入力してください...",
      dragDrop: "血液検査報告書をここにドラッグアンドドロップ",
      supportedFormats: "サポートされている形式：PDF、JPG、PNG",
      selectFile: "ファイルを選択",
      remove: "削除",
      calories: "カロリー",
      notSure: "確実ではありませんか？",
      calculator: "計算機",
      dietType: "食事タイプ：",
      dietaryPreferences: "食事の好み：",
      logIn: "編集するにはログイン",
      numberMeals: "食事の数：",
      numberSnacks: "スナックの数：",
      backHome: "ホームに戻る",
    },
    ar: {
      title: "مخطط الوجبات التلقائي",
      subtitle: "استخدم مولد خطة الوجبات لدينا لإنشاء خطط نظام غذائي مجانية",
      uploadReport: "تحميل تقرير الدم",
      personalInfo: "المعلومات الشخصية",
      age: "العمر",
      weight: "الوزن (كجم)",
      height: "الارتفاع (سم)",
      activityLevel: "مستوى النشاط",
      dietaryRestrictions: "القيود الغذائية",
      goals: "أهداف الصحة",
      generate: "إنشاء خطة الوجبات",
      generating: "جاري الإنشاء...",
      samplePlan: "خطة النظام الغذائي المخصصة لك",
      placeholder: "أدخل المعلومات...",
      dragDrop: "اسحب وأفلت تقرير الدم هنا",
      supportedFormats: "الصيغ المدعومة: PDF و JPG و PNG",
      selectFile: "اختر ملف",
      remove: "إزالة",
      calories: "السعرات الحرارية",
      notSure: "غير متأكد؟",
      calculator: "حاسبة",
      dietType: "نوع النظام الغذائي:",
      dietaryPreferences: "تفضيلات غذائية:",
      logIn: "تسجيل الدخول للتعديل",
      numberMeals: "عدد الوجبات:",
      numberSnacks: "عدد الوجبات الخفيفة:",
      backHome: "العودة إلى الصفحة الرئيسية",
    },
  }

  const t = content[language as keyof typeof content] || content.en

  const dietOptions = [
    "5:2 Diet",
    "Atkins Diet (Phase 1)",
    "Atkins Diet (Phase 2)",
    "Classic Bodybuilding",
    "Flexible Dieting",
    "Ketogenic Diet (beta)",
    "Low Carb",
    "Low Fat",
    "PSMF (beta)",
    "Zone Diet",
  ]

  const dietaryOptions = [
    "I don't have any",
    "Dairy free",
    "Egg free",
    "Fish free",
    "Gluten free",
    "Halal",
    "Kosher",
    "Nut free",
    "Paleo",
    "Pescetarian",
    "Shellfish free",
    "Soy free",
    "Vegan",
    "Vegetarian",
  ]

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setBloodReportFile(e.target.files[0])
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleGenerate = async () => {
    if (!bloodReportFile) {
      setError("Please upload a blood report first")
      return
    }
    
    setGenerating(true)
    setError(null)
    setPlan(null)

    try {
      const requestFormData = new FormData()
      requestFormData.append('file', bloodReportFile)
      requestFormData.append('calories', calories)
      requestFormData.append('diet_type', selectedDiet)
      requestFormData.append('dietary_preferences', dietaryPreferences)
      requestFormData.append('number_meals', meals)
      requestFormData.append('number_snacks', snacks)
      
      if (formData.age) requestFormData.append('age', formData.age)
      if (formData.weight) requestFormData.append('weight', formData.weight)
      if (formData.height) requestFormData.append('height', formData.height)
      if (formData.activityLevel) requestFormData.append('activity_level', formData.activityLevel)
      if (formData.dietaryRestrictions) requestFormData.append('dietary_restrictions', formData.dietaryRestrictions)
      if (formData.goals) requestFormData.append('goals', formData.goals)

      const response = await fetch('http://localhost:8000/api/generate-meal-plan', {
        method: 'POST',
        body: requestFormData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Failed to generate meal plan')
      }

      const data = await response.json()
      
      if (data.success && data.meal_plan) {
        setPlan(data.meal_plan)
      } else {
        throw new Error('Invalid response from server')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while generating the meal plan. Please make sure the backend is running.')
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <Link href="/" className="text-primary hover:text-primary/80 mb-6 inline-block">
            ← {t.backHome}
          </Link>

          {/* Hero Section */}
          <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-3xl p-12 mb-8 text-white">
            <h1 className="text-5xl font-bold mb-4">{t.title}</h1>
            <p className="text-lg">{t.subtitle}</p>
          </div>

          {/* Main Form Section */}
          <Card className="mb-8 border-2 border-border">
            <CardContent className="pt-8">
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                {/* Calories */}
                <div className="bg-white p-6 rounded-lg border-2 border-gray-200">
                  <p className="text-xs font-bold text-gray-500 mb-2">{t.calories}</p>
                  <p className="text-3xl font-bold text-gray-800">{calories}</p>
                  <p className="text-xs text-gray-400 mt-1">kcal</p>
                </div>

                {/* Not Sure */}
                <div className="bg-white p-6 rounded-lg border-2 border-gray-200 flex flex-col justify-center">
                  <p className="text-xs font-bold text-gray-500 mb-3">{t.notSure}?</p>
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white w-full">📊 {t.calculator}</Button>
                </div>

                {/* Diet Type */}
                <div className="bg-white p-6 rounded-lg border-2 border-gray-200">
                  <p className="text-xs font-bold text-gray-500 mb-2">{t.dietType}</p>
                  <select
                    value={selectedDiet}
                    onChange={(e) => setSelectedDiet(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded text-gray-800 font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    {dietOptions.map((diet) => (
                      <option key={diet} value={diet}>
                        {diet}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Dietary Preferences Dropdown */}
              <div className="bg-white p-6 rounded-lg border-2 border-gray-200 mb-6">
                <p className="text-xs font-bold text-gray-500 mb-2">{t.dietaryPreferences}</p>
                <select 
                  value={dietaryPreferences}
                  onChange={(e) => setDietaryPreferences(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded text-gray-800 font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {dietaryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Meals and Snacks */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-xs font-bold text-gray-500 mb-3">{t.numberMeals}:</p>
                  <div className="flex gap-2">
                    {[2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        onClick={() => setMeals(num.toString())}
                        className={`w-12 h-12 rounded-full font-bold transition-all ${
                          meals === num.toString()
                            ? "bg-white text-green-600 border-2 border-green-600"
                            : "bg-green-600 text-white border-2 border-green-600 hover:bg-green-700"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-gray-500 mb-3">{t.numberSnacks}:</p>
                  <div className="flex gap-2">
                    {[0, 1, 2, 3].map((num) => (
                      <button
                        key={num}
                        onClick={() => setSnacks(num.toString())}
                        className={`w-12 h-12 rounded-full font-bold transition-all ${
                          snacks === num.toString()
                            ? "bg-white text-green-600 border-2 border-green-600"
                            : "bg-green-600 text-white border-2 border-green-600 hover:bg-green-700"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upload Blood Report */}
          <Card className="border-2 border-dashed border-border mb-8">
            <CardContent className="pt-8">
              <div className="text-center">
                <Upload className="w-12 h-12 text-primary mx-auto mb-4" />
                <p className="text-foreground font-semibold mb-2">{t.dragDrop}</p>
                <p className="text-sm text-muted-foreground mb-4">{t.supportedFormats}</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={handleFileSelect}
                  className="hidden"
                  accept=".pdf,.jpg,.png,.jpeg,.webp"
                />
                <Button 
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-primary hover:bg-primary/90"
                >
                  {t.selectFile}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Blood Report File Display */}
          {bloodReportFile && (
            <Card className="mb-8">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <File className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold text-foreground">{bloodReportFile.name}</p>
                      <p className="text-sm text-muted-foreground">{(bloodReportFile.size / 1024).toFixed(2)} KB</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setBloodReportFile(null)}
                    className="p-2 hover:bg-red-100 rounded transition-colors"
                  >
                    <X className="w-5 h-5 text-red-500" />
                  </button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Error Message */}
          {error && (
            <Card className="mb-8 border-red-300 bg-red-50 dark:bg-red-950/20">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
                  <p>{error}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            disabled={generating || !bloodReportFile}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white mb-8 py-6 text-lg font-bold"
            size="lg"
          >
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {t.generating}
              </>
            ) : (
              t.generate
            )}
          </Button>

          {plan && (
            <div className="space-y-6">
              {/* Today's Meal Plan Header */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Today's Meal Plan</span>
                    <button className="text-gray-400 hover:text-gray-600">↻</button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Total Nutritional Value */}
                  <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
                    <p className="text-xs font-bold text-gray-500 mb-4">TOTAL NUTRITIONAL VALUE</p>
                    <div className="grid grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-600">Calories</p>
                        <p className="text-2xl font-bold text-gray-800">{plan.totalNutrition.calories}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Protein</p>
                        <p className="text-2xl font-bold text-green-600">{plan.totalNutrition.protein}g</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Carbs</p>
                        <p className="text-2xl font-bold text-orange-600">{plan.totalNutrition.carbs}g</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Fat</p>
                        <p className="text-2xl font-bold text-purple-600">{plan.totalNutrition.fat}g</p>
                      </div>
                    </div>
                    <a href="#" className="text-orange-600 text-sm font-semibold">
                      more values
                    </a>
                  </div>

                  {/* Pie Chart Placeholder */}
                  <div className="bg-gradient-to-br from-green-400 to-green-300 rounded-lg h-48 flex items-center justify-center mb-6 text-white">
                    <div className="text-center">
                      <p className="text-sm opacity-75">Macronutrient Distribution</p>
                      <p className="text-2xl font-bold">Pie Chart</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Meals */}
              {plan.meals.map((meal, idx) => (
                <Card key={idx}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{meal.name}</span>
                      <span className="text-sm text-gray-500 font-normal">Total: {meal.total} Calories</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {meal.recipes.map((recipe, ridx) => (
                        <div key={ridx} className="border border-gray-200 rounded-lg p-4 flex gap-4">
                          <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center">
                            <span className="text-gray-400 text-xs">Recipe Image</span>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-foreground mb-1">{recipe.name}</h4>
                            <p className="text-xs text-gray-500 mb-2">
                              ⏱ {recipe.time} • {recipe.servings} serving • Ingredients
                            </p>
                            <p className="text-sm text-gray-600">
                              {recipe.calories}kcal, {recipe.protein}g Prot, {recipe.carbs}g Carbs, {recipe.fat}g Fat
                            </p>
                          </div>
                          <div className="flex gap-2 flex-col">
                            <button className="text-gray-400 hover:text-gray-600 text-sm">↻ Swap</button>
                            <button className="text-gray-400 hover:text-gray-600 text-sm">📋 Copy</button>
                          </div>
                        </div>
                      ))}
                      <button className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:text-gray-700 font-semibold">
                        + Find Recipe
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
