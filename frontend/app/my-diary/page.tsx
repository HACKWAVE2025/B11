"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/app/language-context"
import { ArrowLeft, Calendar, Pill, Heart, Upload, X, File, Loader2, CheckCircle, Trash2 } from "lucide-react"
import Link from "next/link"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface Period {
  id: number
  date: string
  flow_level: string
  created_at: string
}

interface Medication {
  id: number
  name: string
  dosage: string
  file_path?: string
  created_at: string
}

interface Report {
  id: number
  report_type: string
  report_name: string
  file_path: string
  file_name: string
  date: string
  created_at: string
}

interface HealthStatus {
  overall_health: string
  last_checkup: string | null
}

export default function MyDiaryPage() {
  const router = useRouter()
  const { language } = useLanguage()
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("overview")
  const [loading, setLoading] = useState(true)
  
  // Data states
  const [periods, setPeriods] = useState<Period[]>([])
  const [medications, setMedications] = useState<Medication[]>([])
  const [reports, setReports] = useState<Report[]>([])
  const [healthStatus, setHealthStatus] = useState<HealthStatus>({ overall_health: "Good", last_checkup: null })
  
  // Dialog states
  const [showPeriodDialog, setShowPeriodDialog] = useState(false)
  const [showMedicationDialog, setShowMedicationDialog] = useState(false)
  const [showReportDialog, setShowReportDialog] = useState(false)
  
  // Form states
  const [periodDate, setPeriodDate] = useState("")
  const [periodFlow, setPeriodFlow] = useState("medium")
  const [newMedication, setNewMedication] = useState({ name: "", dosage: "", file: null as File | null })
  const [newReport, setNewReport] = useState({ report_type: "Blood Test Report", report_name: "", file: null as File | null, report_date: "" })
  
  const fileInputRef = useRef<HTMLInputElement>(null)
  const medicationFileInputRef = useRef<HTMLInputElement>(null)
  const reportFileInputRef = useRef<HTMLInputElement>(null)

  // Check login on mount
  useEffect(() => {
    const email = localStorage.getItem('userEmail')
    if (!email) {
      router.push('/login')
    } else {
      setUserEmail(email)
      loadData(email)
    }
  }, [router])

  const loadData = async (email: string) => {
    setLoading(true)
    try {
      // Load periods
      const periodsRes = await fetch(`http://localhost:8000/api/diary/periods?email=${encodeURIComponent(email)}`)
      if (periodsRes.ok) {
        const periodsData = await periodsRes.json()
        setPeriods(periodsData.periods || [])
      }

      // Load medications
      const medsRes = await fetch(`http://localhost:8000/api/diary/medications?email=${encodeURIComponent(email)}`)
      if (medsRes.ok) {
        const medsData = await medsRes.json()
        setMedications(medsData.medications || [])
      }

      // Load reports
      const reportsRes = await fetch(`http://localhost:8000/api/diary/reports?email=${encodeURIComponent(email)}`)
      if (reportsRes.ok) {
        const reportsData = await reportsRes.json()
        setReports(reportsData.reports || [])
      }

      // Load health status
      const statusRes = await fetch(`http://localhost:8000/api/diary/health-status?email=${encodeURIComponent(email)}`)
      if (statusRes.ok) {
        const statusData = await statusRes.json()
        setHealthStatus(statusData.health_status || { overall_health: "Good", last_checkup: null })
      }
    } catch (err) {
      console.error("Error loading data:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleLogPeriod = async () => {
    if (!periodDate || !userEmail) return

    try {
      const formData = new FormData()
      formData.append('email', userEmail)
      formData.append('date', periodDate)
      formData.append('flow_level', periodFlow)

      const response = await fetch('http://localhost:8000/api/diary/periods', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        setPeriodDate("")
        setPeriodFlow("medium")
        setShowPeriodDialog(false)
        loadData(userEmail)
      }
    } catch (err) {
      console.error("Error logging period:", err)
    }
  }

  const handleAddMedication = async () => {
    if (!newMedication.name || !newMedication.dosage || !userEmail) return

    try {
      const formData = new FormData()
      formData.append('email', userEmail)
      formData.append('name', newMedication.name)
      formData.append('dosage', newMedication.dosage)
      if (newMedication.file) {
        formData.append('file', newMedication.file)
      }

      const response = await fetch('http://localhost:8000/api/diary/medications', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        setNewMedication({ name: "", dosage: "", file: null })
        setShowMedicationDialog(false)
        loadData(userEmail)
      }
    } catch (err) {
      console.error("Error adding medication:", err)
    }
  }

  const handleDeleteMedication = async (id: number) => {
    if (!userEmail) return

    try {
      const response = await fetch(`http://localhost:8000/api/diary/medications/${id}?email=${encodeURIComponent(userEmail)}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        loadData(userEmail)
      }
    } catch (err) {
      console.error("Error deleting medication:", err)
    }
  }

  const handleAddReport = async () => {
    if (!newReport.report_name || !newReport.file || !userEmail) return

    try {
      const formData = new FormData()
      formData.append('email', userEmail)
      formData.append('report_type', newReport.report_type)
      formData.append('report_name', newReport.report_name)
      formData.append('file', newReport.file)
      if (newReport.report_date) {
        formData.append('report_date', newReport.report_date)
      }

      const response = await fetch('http://localhost:8000/api/diary/reports', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        setNewReport({ report_type: "Blood Test Report", report_name: "", file: null, report_date: "" })
        setShowReportDialog(false)
        loadData(userEmail)
      }
    } catch (err) {
      console.error("Error adding report:", err)
    }
  }

  const content = {
    en: {
      title: "My Diary",
      overview: "Overview",
      periodTracker: "Period Tracker",
      medications: "Medications",
      recentReports: "Recent Reports",
      healthStatus: "Health Status",
      overallHealth: "Overall Health",
      lastCheckup: "Last Checkup",
      good: "Good",
      bloodTestReport: "Blood Test Report",
      xrayResults: "X-Ray Results",
      currentMedications: "Current Medications",
      active: "Active",
      lastPeriod: "Last Period",
      cycleLength: "Cycle Length",
      status: "Status",
      regular: "Regular",
      cycleInfo: "Cycle Information",
      logPeriod: "Log Period",
      addMedication: "Add Medication",
      addReport: "Add Report",
      medicationName: "Medication Name",
      dosage: "Dosage",
      uploadMedicationProof: "Upload Medication Proof",
      save: "Save",
      cancel: "Cancel",
      periodDialogTitle: "Log Period",
      periodDialogDesc: "Record your period information",
      periodDateLabel: "Period Start Date",
      flowLevel: "Flow Level",
      light: "Light",
      medium: "Medium",
      heavy: "Heavy",
      logout: "Logout",
    },
  }

  const t = content.en

  // Calculate cycle info from periods
  const calculateCycleInfo = () => {
    if (periods.length < 2) {
      return { lastPeriod: null, cycleLength: null, nextPeriod: null }
    }

    const sortedPeriods = [...periods].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    const lastPeriod = sortedPeriods[0]
    const secondLastPeriod = sortedPeriods[1]
    
    const daysDiff = Math.round(
      (new Date(lastPeriod.date).getTime() - new Date(secondLastPeriod.date).getTime()) / (1000 * 60 * 60 * 24)
    )
    
    const nextPeriodDate = new Date(lastPeriod.date)
    nextPeriodDate.setDate(nextPeriodDate.getDate() + daysDiff)

    return {
      lastPeriod: lastPeriod.date,
      cycleLength: daysDiff,
      nextPeriod: nextPeriodDate.toISOString().split('T')[0]
    }
  }

  const cycleInfo = calculateCycleInfo()

  if (loading || !userEmail) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8 flex justify-between items-center">
            <div>
              <Link
                href="/"
                className="flex items-center gap-2 text-foreground hover:text-primary mb-4 transition-colors"
              >
                <ArrowLeft size={20} />
                Back to Home
              </Link>
              <h1 className="text-5xl font-bold text-[#3d1a1a] mb-2">{t.title}</h1>
              <p className="text-muted-foreground">Logged in as: {userEmail}</p>
            </div>
            <Button
              onClick={() => {
                localStorage.removeItem('userEmail')
                router.push('/login')
              }}
              variant="outline"
            >
              {t.logout}
            </Button>
          </div>

          {/* Tabs - Removed Appointments */}
          <div className="flex gap-3 mb-8 flex-wrap">
            <button
              onClick={() => setActiveTab("overview")}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "overview" ? "bg-[#3d1a1a] text-white" : "bg-[#d4c5b9] text-[#3d1a1a] hover:bg-[#c9b8ad]"
              }`}
            >
              {t.overview}
            </button>
            <button
              onClick={() => setActiveTab("periodTracker")}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "periodTracker" ? "bg-[#3d1a1a] text-white" : "bg-[#d4c5b9] text-[#3d1a1a] hover:bg-[#c9b8ad]"
              }`}
            >
              {t.periodTracker}
            </button>
            <button
              onClick={() => setActiveTab("medications")}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === "medications" ? "bg-[#3d1a1a] text-white" : "bg-[#d4c5b9] text-[#3d1a1a] hover:bg-[#c9b8ad]"
              }`}
            >
              {t.medications}
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Recent Reports */}
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-[#3d1a1a] flex items-center justify-between">
                      {t.recentReports}
                      <Button
                        onClick={() => setShowReportDialog(true)}
                        size="sm"
                        className="bg-primary hover:bg-primary/90"
                      >
                        + {t.addReport}
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {reports.length === 0 ? (
                      <p className="text-muted-foreground text-center py-4">No reports yet. Add your first report!</p>
                    ) : (
                      reports.map((report) => (
                        <div key={report.id} className="p-4 bg-[#f5e6e0] rounded-lg border border-[#e0d0c8]">
                          <p className="font-semibold text-[#3d1a1a]">{report.report_name}</p>
                          <p className="text-sm text-[#666] mt-1">{report.report_type}</p>
                          <p className="text-sm text-[#666]">{new Date(report.date).toLocaleDateString()}</p>
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>

                {/* Health Status */}
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-[#3d1a1a]">{t.healthStatus}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-foreground">{t.overallHealth}</span>
                      <span className="text-green-600 font-semibold">{healthStatus.overall_health || t.good}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-foreground">{t.lastCheckup}</span>
                      <span className="text-foreground">
                        {healthStatus.last_checkup ? new Date(healthStatus.last_checkup).toLocaleDateString() : "Not set"}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "periodTracker" && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <Card className="border-border">
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground mb-2">{t.lastPeriod}</p>
                    <p className="text-2xl font-bold text-[#3d1a1a]">
                      {cycleInfo.lastPeriod ? new Date(cycleInfo.lastPeriod).toLocaleDateString() : "Not recorded"}
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-border">
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground mb-2">{t.cycleLength}</p>
                    <p className="text-2xl font-bold text-[#3d1a1a]">
                      {cycleInfo.cycleLength ? `${cycleInfo.cycleLength} days` : "N/A"}
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-border">
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground mb-2">{t.status}</p>
                    <p className="text-2xl font-bold text-[#3d1a1a]">{t.regular}</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-[#3d1a1a]">{t.cycleInfo}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-foreground">
                  {cycleInfo.nextPeriod && (
                    <p>Next Period: Approximately {new Date(cycleInfo.nextPeriod).toLocaleDateString()}</p>
                  )}
                </CardContent>
              </Card>

              <Button
                onClick={() => setShowPeriodDialog(true)}
                className="w-full bg-[#3d1a1a] hover:bg-[#2d1010] text-white py-6"
              >
                {t.logPeriod}
              </Button>

              {/* Period History */}
              {periods.length > 0 && (
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-[#3d1a1a]">Period History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {periods.map((period) => (
                        <div key={period.id} className="p-3 border border-[#e0d0c8] rounded-lg">
                          <p className="font-semibold">{new Date(period.date).toLocaleDateString()}</p>
                          <p className="text-sm text-muted-foreground capitalize">Flow: {period.flow_level}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {activeTab === "medications" && (
            <div className="space-y-6">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-[#3d1a1a]">{t.currentMedications}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {medications.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">No medications added yet.</p>
                  ) : (
                    medications.map((med) => (
                      <div key={med.id} className="p-4 border border-[#e0d0c8] rounded-lg flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-[#3d1a1a]">{med.name}</p>
                          <p className="text-sm text-muted-foreground mt-1">Dosage: {med.dosage}</p>
                          <span className="inline-block mt-3 px-3 py-1 bg-[#d4c5b9] text-[#3d1a1a] rounded-full text-xs font-semibold">
                            {t.active}
                          </span>
                        </div>
                        <Button
                          onClick={() => handleDeleteMedication(med.id)}
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))
                  )}

                  <Button
                    onClick={() => setShowMedicationDialog(true)}
                    className="w-full bg-[#3d1a1a] hover:bg-[#2d1010] text-white"
                  >
                    {t.addMedication}
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>

      {/* Period Dialog */}
      <Dialog open={showPeriodDialog} onOpenChange={setShowPeriodDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.periodDialogTitle}</DialogTitle>
            <DialogDescription>{t.periodDialogDesc}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">{t.periodDateLabel}</label>
              <input
                type="date"
                value={periodDate}
                onChange={(e) => setPeriodDate(e.target.value)}
                className="w-full p-2 border border-border rounded bg-background text-foreground"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">{t.flowLevel}</label>
              <select
                value={periodFlow}
                onChange={(e) => setPeriodFlow(e.target.value)}
                className="w-full p-2 border border-border rounded bg-background text-foreground"
              >
                <option value="light">{t.light}</option>
                <option value="medium">{t.medium}</option>
                <option value="heavy">{t.heavy}</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPeriodDialog(false)}>
              {t.cancel}
            </Button>
            <Button onClick={handleLogPeriod} className="bg-primary hover:bg-primary/90">
              {t.save}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Medication Dialog */}
      <Dialog open={showMedicationDialog} onOpenChange={setShowMedicationDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.addMedication}</DialogTitle>
            <DialogDescription>Add a new medication to your list</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">{t.medicationName}</label>
              <input
                type="text"
                placeholder={t.medicationName}
                value={newMedication.name}
                onChange={(e) => setNewMedication({ ...newMedication, name: e.target.value })}
                className="w-full p-2 border border-border rounded bg-background text-foreground"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">{t.dosage}</label>
              <input
                type="text"
                placeholder={t.dosage}
                value={newMedication.dosage}
                onChange={(e) => setNewMedication({ ...newMedication, dosage: e.target.value })}
                className="w-full p-2 border border-border rounded bg-background text-foreground"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Upload File (Optional)</label>
              <input
                ref={medicationFileInputRef}
                type="file"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setNewMedication({ ...newMedication, file: e.target.files[0] })
                  }
                }}
                className="hidden"
                accept=".pdf,.jpg,.png,.docx"
              />
              <Button
                onClick={() => medicationFileInputRef.current?.click()}
                variant="outline"
                className="w-full"
              >
                {newMedication.file ? newMedication.file.name : "Select File"}
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowMedicationDialog(false)}>
              {t.cancel}
            </Button>
            <Button onClick={handleAddMedication} className="bg-primary hover:bg-primary/90">
              {t.save}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Report Dialog */}
      <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.addReport}</DialogTitle>
            <DialogDescription>Upload a medical report</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Report Type</label>
              <select
                value={newReport.report_type}
                onChange={(e) => setNewReport({ ...newReport, report_type: e.target.value })}
                className="w-full p-2 border border-border rounded bg-background text-foreground"
              >
                <option value="Blood Test Report">Blood Test Report</option>
                <option value="X-Ray Results">X-Ray Results</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Report Name</label>
              <input
                type="text"
                placeholder="e.g., Complete Blood Count"
                value={newReport.report_name}
                onChange={(e) => setNewReport({ ...newReport, report_name: e.target.value })}
                className="w-full p-2 border border-border rounded bg-background text-foreground"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Date (Optional)</label>
              <input
                type="date"
                value={newReport.report_date}
                onChange={(e) => setNewReport({ ...newReport, report_date: e.target.value })}
                className="w-full p-2 border border-border rounded bg-background text-foreground"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Upload File</label>
              <input
                ref={reportFileInputRef}
                type="file"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setNewReport({ ...newReport, file: e.target.files[0] })
                  }
                }}
                className="hidden"
                accept=".pdf,.jpg,.png,.jpeg,.webp"
              />
              <Button
                onClick={() => reportFileInputRef.current?.click()}
                variant="outline"
                className="w-full"
              >
                {newReport.file ? newReport.file.name : "Select File"}
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowReportDialog(false)}>
              {t.cancel}
            </Button>
            <Button onClick={handleAddReport} className="bg-primary hover:bg-primary/90">
              {t.save}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  )
}
