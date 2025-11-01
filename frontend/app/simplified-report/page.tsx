"use client"

import type React from "react"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/app/language-context"
import { Upload, File, X, Loader2, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function SimplifiedReportPage() {
  const { language } = useLanguage()
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [report, setReport] = useState<string | null>(null)

  const content = {
    en: {
      title: "Simplified Medical Report",
      desc: "Upload your medical reports and get a simplified, easy-to-understand summary",
      uploadReport: "Upload Medical Report",
      dragDrop: "Drag and drop your report here",
      supportedFormats: "Supported formats: PDF, JPG, PNG",
      selectFile: "Select File",
      simplify: "Simplify Report",
      simplifying: "Simplifying...",
      remove: "Remove",
      simplifiedReport: "Simplified Report",
      backHome: "Back to Home",
    },
    es: {
      title: "Informe Médico Simplificado",
      desc: "Carga tus informes médicos y obtén un resumen simplificado y fácil de entender",
      uploadReport: "Cargar Informe Médico",
      dragDrop: "Arrastra y suelta tu informe aquí",
      supportedFormats: "Formatos soportados: PDF, JPG, PNG",
      selectFile: "Seleccionar Archivo",
      simplify: "Simplificar Informe",
      simplifying: "Simplificando...",
      remove: "Eliminar",
      simplifiedReport: "Informe Simplificado",
      backHome: "Volver a Inicio",
    },
    fr: {
      title: "Rapport Médical Simplifié",
      desc: "Téléchargez vos rapports médicaux et obtenez un résumé simplifié et facile à comprendre",
      uploadReport: "Télécharger un Rapport Médical",
      dragDrop: "Glissez-déposez votre rapport ici",
      supportedFormats: "Formats supportés: PDF, JPG, PNG",
      selectFile: "Sélectionner un Fichier",
      simplify: "Simplifier le Rapport",
      simplifying: "Simplification en cours...",
      remove: "Supprimer",
      simplifiedReport: "Rapport Simplifié",
      backHome: "Retour à l'Accueil",
    },
  }

  const t = content[language as keyof typeof content]

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFile(e.target.files[0])
    }
  }

  const handleSimplify = () => {
    if (!uploadedFile) {
      alert("Please upload a report first")
      return
    }
    setAnalyzing(true)
    setTimeout(() => {
      setReport(`
SIMPLIFIED MEDICAL REPORT

File: ${uploadedFile.name}
Report Date: ${new Date().toLocaleDateString()}

WHAT THIS MEANS IN SIMPLE TERMS:

1. BLOOD PRESSURE
   Your Result: 120/80 mmHg
   What It Means: This is normal and healthy. Your heart is pumping blood at a good rate.

2. GLUCOSE LEVEL
   Your Result: 110 mg/dL
   What It Means: Slightly elevated. Try to reduce sugar intake and exercise regularly.

3. CHOLESTEROL
   Your Result: Within normal range
   What It Means: Good! Your cholesterol levels are healthy.

4. HEMOGLOBIN
   Your Result: 14.5 g/dL
   What It Means: Normal. Your blood is carrying oxygen well.

WHAT YOU SHOULD DO:
✓ Continue your current lifestyle
✓ Exercise 30 minutes daily
✓ Eat healthy foods
✓ Drink plenty of water
✓ Schedule a follow-up in 3 months

WHEN TO CONTACT YOUR DOCTOR:
- If you experience chest pain
- If you feel unusually tired
- If you have persistent headaches

Remember: This is a simplified summary. Always consult with your healthcare provider for detailed medical advice.
      `)
      setAnalyzing(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-12 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/" className="text-primary hover:text-primary/80 mb-6 inline-block">
            ← {t.backHome}
          </Link>

          <h1 className="text-4xl font-bold text-foreground mb-2">{t.title}</h1>
          <p className="text-muted-foreground mb-8">{t.desc}</p>

          {/* Upload Area */}
          <Card className="border-2 border-dashed border-border mb-8">
            <CardContent className="pt-8">
              <div className="text-center">
                <Upload className="w-12 h-12 text-primary mx-auto mb-4" />
                <p className="text-foreground font-semibold mb-2">{t.dragDrop}</p>
                <p className="text-sm text-muted-foreground mb-4">{t.supportedFormats}</p>
                <label>
                  <input type="file" onChange={handleFileSelect} className="hidden" accept=".pdf,.jpg,.png" />
                  <Button className="bg-primary hover:bg-primary/90">{t.selectFile}</Button>
                </label>
              </div>
            </CardContent>
          </Card>

          {/* File Display */}
          {uploadedFile && (
            <Card className="mb-8">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <File className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold text-foreground">{uploadedFile.name}</p>
                      <p className="text-sm text-muted-foreground">{(uploadedFile.size / 1024).toFixed(2)} KB</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setUploadedFile(null)
                      setReport(null)
                    }}
                    className="p-2 hover:bg-red-100 rounded transition-colors"
                  >
                    <X className="w-5 h-5 text-red-500" />
                  </button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Simplify Button */}
          <Button
            onClick={handleSimplify}
            disabled={analyzing || !uploadedFile}
            className="w-full bg-primary hover:bg-primary/90 mb-8"
            size="lg"
          >
            {analyzing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {t.simplifying}
              </>
            ) : (
              t.simplify
            )}
          </Button>

          {/* Simplified Report */}
          {report && (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <CardTitle>{t.simplifiedReport}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <pre className="whitespace-pre-wrap text-foreground text-sm bg-secondary/30 p-4 rounded-lg font-mono">
                  {report}
                </pre>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
