"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Upload, File, X, ChevronDown, FileText, Heart, Activity, Pill, Users, AlertCircle, Edit } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useLanguage } from "@/app/language-context"
import { useAuth } from "@/app/auth-provider"
import { useRouter } from "next/navigation"

interface SavedDocument {
  id: number
  file_name: string
  document_type: string
  created_at: string
}

export default function PortfolioPage() {
  const { language } = useLanguage()
  const { isAuthenticated, userEmail } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
    } else if (userEmail) {
      loadPortfolioData()
    }
  }, [isAuthenticated, router, userEmail])

  const [expandedSection, setExpandedSection] = useState<"documents" | "form" | null>(null)
  const [files, setFiles] = useState<File[]>([])
  const [savedDocuments, setSavedDocuments] = useState<SavedDocument[]>([])
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error", text: string } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [formResponses, setFormResponses] = useState({
    // Patient Information
    initials: "",
    age: "",
    gender: "",
    insurance: "",
    living: "",
    // Allergies
    drugAllergies: "",
    envAllergies: "",
    adr: "",
    // Medical Info
    chiefComplaint: "",
    historyIllness: "",
    pastMedical: "",
    familyHistory: "",
    // Social History
    tobacco: false,
    tobaccoDetails: "",
    alcohol: false,
    alcoholDetails: "",
    caffeine: false,
    caffeineDetails: "",
    recreation: false,
    recreationDetails: "",
    // Immunization
    immunizationComments: "",
    // Medications
    medications: "",
    antibiotics: "",
  })

  const content = {
    en: {
      title: "My Portfolio",
      subtitle: "Manage Your Health Records",
      description: "Upload medical documents or fill out your health information form",
      documentsTitle: "Documents Upload",
      documentsDesc: "Upload your medical reports and test results",
      formTitle: "Health Information Form",
      formDesc: "Complete your health profile with detailed information",
      bloodReports: "Blood Reports",
      xrays: "X-Ray Results",
      other: "Other Documents",
      // Form labels
      patientInfo: "Patient Information",
      patientInitials: "Patient Initials",
      age: "Age",
      gender: "Gender",
      male: "Male",
      female: "Female",
      insurance: "Health Insurance",
      living: "Living Arrangements",
      allergies: "Allergies",
      drugAllergies: "Drug Allergies & Reactions",
      envAllergies: "Environmental Allergies & Reactions",
      adrAllergies: "ADR (Adverse Drug Reaction)",
      medicalInfo: "Medical Information",
      chiefComplaint: "Chief Complaint/Reason for Visit",
      historyIllness: "History of Present Illness",
      pastMedical: "Past Medical History",
      familyHistory: "Family History",
      socialHistory: "Social History",
      tobacco: "Tobacco Use",
      tbYes: "Yes",
      tbNo: "No",
      tbPacksPerDay: "0-1 packs/day, 1+ packs/day, Previous history",
      alcohol: "Alcohol Use",
      alcConsumption: "<2, 2-6, >6 drinks/week, History of dependence",
      caffeine: "Caffeine Use",
      cafConsumption: "<2, 2-6, >6 cups/day, History of dependence",
      recreation: "Other Recreational Drug Use",
      immunization: "Immunization",
      immunizationComments: "Comments",
      medications: "Medication List",
      medicationName: "Current Medications (including OTC and Herbals)",
      medicationDetails: "Indication, Start Date, Response/Safety/Effectiveness",
      antibiotics: "Antibiotic Use in Past 3 Months",
      upload: "Upload Documents",
      save: "Save Form",
      saving: "Saving...",
      uploaded: "Documents uploaded successfully!",
      saved: "Health information saved successfully!",
      supportedFormats: "Supported: PDF, JPG, PNG, DOCX",
      dragDrop: "Drag and drop files here or click to select",
      selectFiles: "Select Files",
      removeFile: "Remove",
      noFiles: "No documents uploaded yet",
      formPlaceholder: "Enter your information...",
      detailsPlaceholder: "Add details...",
    },
    es: {
      title: "Mi Portafolio",
      subtitle: "Gestionar Registros de Salud",
      description: "Cargue documentos médicos o complete su formulario de información de salud",
      documentsTitle: "Carga de Documentos",
      documentsDesc: "Cargue sus informes médicos y resultados de pruebas",
      formTitle: "Formulario de Información de Salud",
      formDesc: "Complete su perfil de salud con información detallada",
      bloodReports: "Informes de Sangre",
      xrays: "Resultados de Rayos X",
      other: "Otros Documentos",
      patientInfo: "Información del Paciente",
      patientInitials: "Iniciales del Paciente",
      age: "Edad",
      gender: "Género",
      male: "Masculino",
      female: "Femenino",
      insurance: "Seguro de Salud",
      living: "Arreglos de Vivienda",
      allergies: "Alergias",
      drugAllergies: "Alergias a Medicamentos y Reacciones",
      envAllergies: "Alergias Ambientales y Reacciones",
      adrAllergies: "ADR (Reacción Adversa a Medicamentos)",
      medicalInfo: "Información Médica",
      chiefComplaint: "Queja Principal/Razón de la Consulta",
      historyIllness: "Historia de la Enfermedad Actual",
      pastMedical: "Antecedentes Médicos",
      familyHistory: "Historial Familiar",
      socialHistory: "Historia Social",
      tobacco: "Uso de Tabaco",
      tbYes: "Sí",
      tbNo: "No",
      tbPacksPerDay: "0-1 paquetes/día, 1+ paquetes/día, Historia previa",
      alcohol: "Consumo de Alcohol",
      alcConsumption: "<2, 2-6, >6 bebidas/semana, Historia de dependencia",
      caffeine: "Consumo de Cafeína",
      cafConsumption: "<2, 2-6, >6 tazas/día, Historia de dependencia",
      recreation: "Otro Uso de Drogas Recreativas",
      immunization: "Inmunización",
      immunizationComments: "Comentarios",
      medications: "Lista de Medicamentos",
      medicationName: "Medicamentos Actuales (incluyendo OTC y Herbales)",
      medicationDetails: "Indicación, Fecha de Inicio, Respuesta/Seguridad/Efectividad",
      antibiotics: "Uso de Antibióticos en los Últimos 3 Meses",
      upload: "Cargar Documentos",
      save: "Guardar Formulario",
      saving: "Guardando...",
      uploaded: "¡Documentos cargados correctamente!",
      saved: "¡Información de salud guardada correctamente!",
      supportedFormats: "Compatible: PDF, JPG, PNG, DOCX",
      dragDrop: "Arrastra y suelta archivos aquí o haz clic para seleccionar",
      selectFiles: "Seleccionar Archivos",
      removeFile: "Eliminar",
      noFiles: "Ningún documento cargado aún",
      formPlaceholder: "Ingrese su información...",
      detailsPlaceholder: "Agregue detalles...",
    },
    fr: {
      title: "Mon Portefeuille",
      subtitle: "Gérer Vos Dossiers de Santé",
      description: "Téléchargez des documents médicaux ou remplissez votre formulaire d'information de santé",
      documentsTitle: "Téléchargement de Documents",
      documentsDesc: "Téléchargez vos rapports médicaux et résultats de tests",
      formTitle: "Formulaire d'Information de Santé",
      formDesc: "Complétez votre profil de santé avec des informations détaillées",
      bloodReports: "Rapports Sanguins",
      xrays: "Résultats des Rayons X",
      other: "Autres Documents",
      patientInfo: "Informations du Patient",
      patientInitials: "Initiales du Patient",
      age: "Âge",
      gender: "Sexe",
      male: "Homme",
      female: "Femme",
      insurance: "Assurance Maladie",
      living: "Arrangements de Vie",
      allergies: "Allergies",
      drugAllergies: "Allergies aux Médicaments et Réactions",
      envAllergies: "Allergies Environnementales et Réactions",
      adrAllergies: "ADR (Réaction Indésirable aux Médicaments)",
      medicalInfo: "Informations Médicales",
      chiefComplaint: "Plainte Principale/Raison de la Visite",
      historyIllness: "Antécédents de la Maladie Actuelle",
      pastMedical: "Antécédents Médicaux",
      familyHistory: "Antécédents Familiaux",
      socialHistory: "Antécédents Sociaux",
      tobacco: "Consommation de Tabac",
      tbYes: "Oui",
      tbNo: "Non",
      tbPacksPerDay: "0-1 paquets/jour, 1+ paquets/jour, Antécédents",
      alcohol: "Consommation d'Alcool",
      alcConsumption: "<2, 2-6, >6 verres/semaine, Antécédents de dépendance",
      caffeine: "Consommation de Caféine",
      cafConsumption: "<2, 2-6, >6 tasses/jour, Antécédents de dépendance",
      recreation: "Autre Consommation de Drogues Récréatives",
      immunization: "Immunisation",
      immunizationComments: "Commentaires",
      medications: "Liste des Médicaments",
      medicationName: "Médicaments Actuels (y compris OTC et Herbes)",
      medicationDetails: "Indication, Date de Début, Réponse/Sécurité/Efficacité",
      antibiotics: "Utilisation d'Antibiotiques au Cours des 3 Derniers Mois",
      upload: "Télécharger des Documents",
      save: "Enregistrer le Formulaire",
      saving: "Enregistrement...",
      uploaded: "Documents téléchargés avec succès!",
      saved: "Informations de santé enregistrées avec succès!",
      supportedFormats: "Supporté: PDF, JPG, PNG, DOCX",
      dragDrop: "Faites glisser et déposez les fichiers ici ou cliquez pour sélectionner",
      selectFiles: "Sélectionner les Fichiers",
      removeFile: "Supprimer",
      noFiles: "Aucun document téléchargé pour le moment",
      formPlaceholder: "Entrez votre information...",
      detailsPlaceholder: "Ajouter des détails...",
    },
    de: {
      title: "Mein Portfolio",
      subtitle: "Verwalten Sie Ihre Gesundheitsakten",
      description: "Laden Sie medizinische Dokumente hoch oder füllen Sie Ihr Gesundheitsinformationsformular aus",
      documentsTitle: "Dokumentenupload",
      documentsDesc: "Laden Sie Ihre medizinischen Berichte und Testergebnisse hoch",
      formTitle: "Gesundheitsinformationsformular",
      formDesc: "Vervollständigen Sie Ihr Gesundheitsprofil mit detaillierten Informationen",
      bloodReports: "Blutberichte",
      xrays: "Röntgenergebnisse",
      other: "Weitere Dokumente",
      patientInfo: "Patienteninformationen",
      patientInitials: "Patienteninitiale",
      age: "Alter",
      gender: "Geschlecht",
      male: "Männlich",
      female: "Weiblich",
      insurance: "Krankenversicherung",
      living: "Wohnarrangements",
      allergies: "Allergien",
      drugAllergies: "Arzneimittelallergien und Reaktionen",
      envAllergies: "Umweltallergien und Reaktionen",
      adrAllergies: "ADR (Unerwünschte Arzneimittelnebenwirkung)",
      medicalInfo: "Medizinische Informationen",
      chiefComplaint: "Hauptbeschwerde/Grund für den Besuch",
      historyIllness: "Krankengeschichte",
      pastMedical: "Medizinische Vorgeschichte",
      familyHistory: "Familiengeschichte",
      socialHistory: "Soziale Vorgeschichte",
      tobacco: "Tabakkonsum",
      tbYes: "Ja",
      tbNo: "Nein",
      tbPacksPerDay: "0-1 Packungen/Tag, 1+ Packungen/Tag, Vorherige Geschichte",
      alcohol: "Alkoholkonsum",
      alcConsumption: "<2, 2-6, >6 Drinks/Woche, Abhängigkeitsgeschichte",
      caffeine: "Koffeinkonsum",
      cafConsumption: "<2, 2-6, >6 Tassen/Tag, Abhängigkeitsgeschichte",
      recreation: "Sonstige Freizeitdrogenbenutzung",
      immunization: "Impfung",
      immunizationComments: "Anmerkungen",
      medications: "Medikatenliste",
      medicationName: "Aktuelle Medikamente (einschließlich OTC und Kräuter)",
      medicationDetails: "Indikation, Startdatum, Reaktion/Sicherheit/Wirksamkeit",
      antibiotics: "Antibiotika-Anwendung in den letzten 3 Monaten",
      upload: "Dokumente Hochladen",
      save: "Formular Speichern",
      saving: "Speichern...",
      uploaded: "Dokumente erfolgreich hochgeladen!",
      saved: "Gesundheitsinformationen erfolgreich gespeichert!",
      supportedFormats: "Unterstützt: PDF, JPG, PNG, DOCX",
      dragDrop: "Dateien hier ziehen und ablegen oder zum Auswählen klicken",
      selectFiles: "Dateien Auswählen",
      removeFile: "Entfernen",
      noFiles: "Noch keine Dokumente hochgeladen",
      formPlaceholder: "Geben Sie Ihre Informationen ein...",
      detailsPlaceholder: "Details hinzufügen...",
    },
    pt: {
      title: "Meu Portfólio",
      subtitle: "Gerenciar Seus Registros de Saúde",
      description: "Faça upload de documentos médicos ou preencha seu formulário de informações de saúde",
      documentsTitle: "Upload de Documentos",
      documentsDesc: "Envie seus relatórios médicos e resultados de testes",
      formTitle: "Formulário de Informações de Saúde",
      formDesc: "Complete seu perfil de saúde com informações detalhadas",
      bloodReports: "Relatórios de Sangue",
      xrays: "Resultados de Raios X",
      other: "Outros Documentos",
      patientInfo: "Informações do Paciente",
      patientInitials: "Iniciais do Paciente",
      age: "Idade",
      gender: "Gênero",
      male: "Masculino",
      female: "Feminino",
      insurance: "Seguro de Saúde",
      living: "Arranjos de Moradia",
      allergies: "Alergias",
      drugAllergies: "Alergias a Medicamentos e Reações",
      envAllergies: "Alergias Ambientais e Reações",
      adrAllergies: "ADR (Reação Adversa a Medicamentos)",
      medicalInfo: "Informações Médicas",
      chiefComplaint: "Queixa Principal/Motivo da Consulta",
      historyIllness: "Histórico da Doença Atual",
      pastMedical: "Histórico Médico Passado",
      familyHistory: "Histórico Familiar",
      socialHistory: "Histórico Social",
      tobacco: "Uso de Tabaco",
      tbYes: "Sim",
      tbNo: "Não",
      tbPacksPerDay: "0-1 maços/dia, 1+ maços/dia, Histórico anterior",
      alcohol: "Consumo de Álcool",
      alcConsumption: "<2, 2-6, >6 bebidas/semana, Histórico de dependência",
      caffeine: "Consumo de Cafeína",
      cafConsumption: "<2, 2-6, >6 xícaras/dia, Histórico de dependência",
      recreation: "Outro Uso de Drogas Recreativas",
      immunization: "Imunização",
      immunizationComments: "Comentários",
      medications: "Lista de Medicamentos",
      medicationName: "Medicamentos Atuais (incluindo OTC e Ervas)",
      medicationDetails: "Indicação, Data de Início, Resposta/Segurança/Eficácia",
      antibiotics: "Uso de Antibióticos nos Últimos 3 Meses",
      upload: "Upload de Documentos",
      save: "Salvar Formulário",
      saving: "Salvando...",
      uploaded: "Documentos enviados com sucesso!",
      saved: "Informações de saúde salvas com sucesso!",
      supportedFormats: "Suportado: PDF, JPG, PNG, DOCX",
      dragDrop: "Arraste e solte arquivos aqui ou clique para selecionar",
      selectFiles: "Selecionar Arquivos",
      removeFile: "Remover",
      noFiles: "Nenhum documento enviado ainda",
      formPlaceholder: "Digite suas informações...",
      detailsPlaceholder: "Adicionar detalhes...",
    },
    it: {
      title: "Il Mio Portfolio",
      subtitle: "Gestisci i Tuoi Registri Sanitari",
      description: "Carica documenti medici o compila il tuo modulo di informazioni sanitarie",
      documentsTitle: "Caricamento Documenti",
      documentsDesc: "Carica i tuoi rapporti medici e risultati dei test",
      formTitle: "Modulo Informazioni Sanitarie",
      formDesc: "Completa il tuo profilo sanitario con informazioni dettagliate",
      bloodReports: "Rapporti Sangue",
      xrays: "Risultati Raggi X",
      other: "Altri Documenti",
      patientInfo: "Informazioni Paziente",
      patientInitials: "Iniziali Paziente",
      age: "Età",
      gender: "Genere",
      male: "Maschio",
      female: "Femmina",
      insurance: "Assicurazione Sanitaria",
      living: "Arrangiamenti Abitativi",
      allergies: "Allergie",
      drugAllergies: "Allergie ai Farmaci e Reazioni",
      envAllergies: "Allergie Ambientali e Reazioni",
      adrAllergies: "ADR (Reazione Avversa ai Farmaci)",
      medicalInfo: "Informazioni Mediche",
      chiefComplaint: "Lamentela Principale/Motivo della Visita",
      historyIllness: "Anamnesi della Malattia Attuale",
      pastMedical: "Anamnesi Medica Precedente",
      familyHistory: "Anamnesi Familiare",
      socialHistory: "Anamnesi Sociale",
      tobacco: "Uso di Tabacco",
      tbYes: "Sì",
      tbNo: "No",
      tbPacksPerDay: "0-1 pacchetti/giorno, 1+ pacchetti/giorno, Anamnesi precedente",
      alcohol: "Consumo di Alcol",
      alcConsumption: "<2, 2-6, >6 drink/settimana, Anamnesi di dipendenza",
      caffeine: "Consumo di Caffeina",
      cafConsumption: "<2, 2-6, >6 tazze/giorno, Anamnesi di dipendenza",
      recreation: "Altro Uso di Droghe Ricreative",
      immunization: "Immunizzazione",
      immunizationComments: "Commenti",
      medications: "Elenco Farmaci",
      medicationName: "Farmaci Attuali (inclusi OTC e Erbe)",
      medicationDetails: "Indicazione, Data Inizio, Risposta/Sicurezza/Efficacia",
      antibiotics: "Uso di Antibiotici negli Ultimi 3 Mesi",
      upload: "Carica Documenti",
      save: "Salva Modulo",
      saving: "Salvataggio...",
      uploaded: "Documenti caricati con successo!",
      saved: "Informazioni sanitarie salvate con successo!",
      supportedFormats: "Supportato: PDF, JPG, PNG, DOCX",
      dragDrop: "Trascina i file qui o fai clic per selezionare",
      selectFiles: "Seleziona File",
      removeFile: "Rimuovi",
      noFiles: "Nessun documento caricato ancora",
      formPlaceholder: "Immetti le tue informazioni...",
      detailsPlaceholder: "Aggiungi dettagli...",
    },
    zh: {
      title: "我的作品集",
      subtitle: "管理您的健康记录",
      description: "上传医疗文件或填写您的健康信息表格",
      documentsTitle: "文件上传",
      documentsDesc: "上传您的医疗报告和测试结果",
      formTitle: "健康信息表",
      formDesc: "用详细信息完成您的健康档案",
      bloodReports: "血液报告",
      xrays: "X光结果",
      other: "其他文件",
      patientInfo: "患者信息",
      patientInitials: "患者姓名缩写",
      age: "年龄",
      gender: "性别",
      male: "男性",
      female: "女性",
      insurance: "健康保险",
      living: "生活安排",
      allergies: "过敏症",
      drugAllergies: "药物过敏和反应",
      envAllergies: "环境过敏和反应",
      adrAllergies: "ADR（不良药物反应）",
      medicalInfo: "医疗信息",
      chiefComplaint: "主要症状/就诊原因",
      historyIllness: "现病史",
      pastMedical: "既往病史",
      familyHistory: "家族史",
      socialHistory: "社会史",
      tobacco: "烟草使用",
      tbYes: "是",
      tbNo: "否",
      tbPacksPerDay: "每天0-1包、1+包、既往史",
      alcohol: "酒精使用",
      alcConsumption: "<2、2-6、>6 drinks/周、成瘾史",
      caffeine: "咖啡因使用",
      cafConsumption: "<2、2-6、>6 cups/天、成瘾史",
      recreation: "其他娱乐性药物使用",
      immunization: "免疫接种",
      immunizationComments: "评论",
      medications: "药物清单",
      medicationName: "当前药物（包括非处方药和草药）",
      medicationDetails: "指征、开始日期、反应/安全性/有效性",
      antibiotics: "过去3个月的抗生素使用",
      upload: "上传文件",
      save: "保存表格",
      saving: "保存中...",
      uploaded: "文件上传成功！",
      saved: "健康信息保存成功！",
      supportedFormats: "支持：PDF、JPG、PNG、DOCX",
      dragDrop: "将文件拖放到此处或单击选择",
      selectFiles: "选择文件",
      removeFile: "移除",
      noFiles: "尚未上传任何文件",
      formPlaceholder: "输入您的信息...",
      detailsPlaceholder: "添加详细信息...",
    },
    ja: {
      title: "マイポートフォリオ",
      subtitle: "健康記録を管理",
      description: "医療文書をアップロードするか、健康情報フォームを入力してください",
      documentsTitle: "ドキュメントアップロード",
      documentsDesc: "医療報告書とテスト結果をアップロード",
      formTitle: "健康情報フォーム",
      formDesc: "詳細情報を使用してヘルスプロフィールを完成させる",
      bloodReports: "血液検査報告書",
      xrays: "X線結果",
      other: "その他の文書",
      patientInfo: "患者情報",
      patientInitials: "患者姓名イニシャル",
      age: "年齢",
      gender: "性別",
      male: "男性",
      female: "女性",
      insurance: "健康保険",
      living: "生活の取り決め",
      allergies: "アレルギー",
      drugAllergies: "医薬品アレルギーと反応",
      envAllergies: "環境アレルギーと反応",
      adrAllergies: "ADR（医薬品有害反応）",
      medicalInfo: "医療情報",
      chiefComplaint: "主訴/受診理由",
      historyIllness: "現病歴",
      pastMedical: "既往歴",
      familyHistory: "家族歴",
      socialHistory: "社会歴",
      tobacco: "タバコ使用",
      tbYes: "はい",
      tbNo: "いいえ",
      tbPacksPerDay: "1日0-1パック、1+パック、以前の履歴",
      alcohol: "アルコール使用",
      alcConsumption: "<2、2-6、>6ドリンク/週、依存症の履歴",
      caffeine: "カフェイン使用",
      cafConsumption: "<2、2-6、>6カップ/日、依存症の履歴",
      recreation: "その他の娯楽用医薬品使用",
      immunization: "予防接種",
      immunizationComments: "コメント",
      medications: "薬物リスト",
      medicationName: "現在の医薬品（OTCとハーブを含む）",
      medicationDetails: "適応症、開始日、反応/安全性/有効性",
      antibiotics: "過去3ヶ月の抗生物質使用",
      upload: "ドキュメントをアップロード",
      save: "フォームを保存",
      saving: "保存中...",
      uploaded: "ファイルが正常にアップロードされました！",
      saved: "健康情報が正常に保存されました！",
      supportedFormats: "サポート：PDF、JPG、PNG、DOCX",
      dragDrop: "ここにファイルをドラッグアンドドロップするか、クリックして選択",
      selectFiles: "ファイルを選択",
      removeFile: "削除",
      noFiles: "まだドキュメントがアップロードされていません",
      formPlaceholder: "情報を入力してください...",
      detailsPlaceholder: "詳細を追加...",
    },
    ar: {
      title: "حقيبتي",
      subtitle: "إدارة سجلاتك الصحية",
      description: "قم بتحميل المستندات الطبية أو ملء نموذج معلومات صحتك",
      documentsTitle: "تحميل المستندات",
      documentsDesc: "قم بتحميل تقاريرك الطبية ونتائج الاختبارات",
      formTitle: "نموذج معلومات الصحة",
      formDesc: "أكمل ملف الصحة الخاص بك بمعلومات مفصلة",
      bloodReports: "تقارير الدم",
      xrays: "نتائج الأشعة السينية",
      other: "مستندات أخرى",
      patientInfo: "معلومات المريض",
      patientInitials: "الأحرف الأولى من اسم المريض",
      age: "العمر",
      gender: "الجنس",
      male: "ذكر",
      female: "أنثى",
      insurance: "التأمين الصحي",
      living: "ترتيبات المعيشة",
      allergies: "الحساسية",
      drugAllergies: "حساسية الأدوية والتفاعلات",
      envAllergies: "الحساسية البيئية والتفاعلات",
      adrAllergies: "ADR (التفاعل الضار للدواء)",
      medicalInfo: "المعلومات الطبية",
      chiefComplaint: "الشكوى الرئيسية / سبب الزيارة",
      historyIllness: "تاريخ المرض الحالي",
      pastMedical: "التاريخ الطبي السابق",
      familyHistory: "السجل العائلي",
      socialHistory: "السجل الاجتماعي",
      tobacco: "استخدام التبغ",
      tbYes: "نعم",
      tbNo: "لا",
      tbPacksPerDay: "0-1 علبة/يوم، 1+ علبة/يوم، السجل السابق",
      alcohol: "استهلاك الكحول",
      alcConsumption: "<2، 2-6، >6 مشروبات/أسبوع، سجل الإدمان",
      caffeine: "استهلاك الكافيين",
      cafConsumption: "<2، 2-6، >6 فناجين/يوم، سجل الإدمان",
      recreation: "استخدام أدوية ترفيهية أخرى",
      immunization: "التطعيم",
      immunizationComments: "التعليقات",
      medications: "قائمة الأدوية",
      medicationName: "الأدوية الحالية (بما في ذلك الأدوية بدون وصفة طبية والأعشاب)",
      medicationDetails: "المؤشر، تاريخ البدء، الاستجابة/الأمان/الفعالية",
      antibiotics: "استخدام المضادات الحيوية في الأشهر الثلاثة الماضية",
      upload: "تحميل المستندات",
      save: "حفظ النموذج",
      saving: "جاري الحفظ...",
      uploaded: "تم تحميل المستندات بنجاح!",
      saved: "تم حفظ معلومات الصحة بنجاح!",
      supportedFormats: "المدعومة: PDF، JPG، PNG، DOCX",
      dragDrop: "اسحب الملفات هنا أو انقر للاختيار",
      selectFiles: "اختر الملفات",
      removeFile: "إزالة",
      noFiles: "لم يتم تحميل أي مستندات حتى الآن",
      formPlaceholder: "أدخل معلوماتك...",
      detailsPlaceholder: "أضف التفاصيل...",
    },
  }

  const t = content[language as keyof typeof content] || content.en

  const loadPortfolioData = async () => {
    if (!userEmail) return
    
    setLoading(true)
    try {
      const response = await fetch(`http://localhost:8000/api/portfolio?email=${encodeURIComponent(userEmail)}`)
      const data = await response.json()
      
      if (data.success) {
        // Load form data
        if (data.form) {
          setIsEditMode(false) // Start in view mode when data exists
          setFormResponses({
            initials: data.form.initials || "",
            age: data.form.age || "",
            gender: data.form.gender || "",
            insurance: data.form.insurance || "",
            living: data.form.living || "",
            drugAllergies: data.form.drug_allergies || "",
            envAllergies: data.form.env_allergies || "",
            adr: data.form.adr || "",
            chiefComplaint: data.form.chief_complaint || "",
            historyIllness: data.form.history_illness || "",
            pastMedical: data.form.past_medical || "",
            familyHistory: data.form.family_history || "",
            tobacco: data.form.tobacco === 1,
            tobaccoDetails: data.form.tobacco_details || "",
            alcohol: data.form.alcohol === 1,
            alcoholDetails: data.form.alcohol_details || "",
            caffeine: data.form.caffeine === 1,
            caffeineDetails: data.form.caffeine_details || "",
            recreation: data.form.recreation === 1,
            recreationDetails: data.form.recreation_details || "",
            immunizationComments: data.form.immunization_comments || "",
            medications: data.form.medications || "",
            antibiotics: data.form.antibiotics || "",
          })
        }
        
        // Load documents
        if (data.documents) {
          setSavedDocuments(data.documents)
        }
      }
    } catch (error) {
      console.error("Error loading portfolio data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles([...files, ...Array.from(e.target.files)])
    }
    // Reset input to allow selecting the same file again
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSelectFilesClick = () => {
    fileInputRef.current?.click()
  }

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const handleFormChange = (field: string, value: any) => {
    setFormResponses((prev) => ({ ...prev, [field]: value }))
  }

  const handleUploadFiles = async () => {
    if (files.length === 0 || !userEmail) {
      setMessage({ type: "error", text: "Please select files first" })
      return
    }
    
    setUploading(true)
    setMessage(null)
    
    try {
      const formData = new FormData()
      formData.append('email', userEmail)
      formData.append('document_type', 'other')
      
      files.forEach(file => {
        formData.append('files', file)
      })
      
      const response = await fetch('http://localhost:8000/api/portfolio/documents', {
        method: 'POST',
        body: formData,
      })
      
      const data = await response.json()
      
      if (data.success) {
        setMessage({ type: "success", text: t.uploaded })
        setFiles([])
        loadPortfolioData() // Reload to show new files
      } else {
        setMessage({ type: "error", text: "Failed to upload files" })
      }
    } catch (error) {
      setMessage({ type: "error", text: "Error uploading files. Please try again." })
    } finally {
      setUploading(false)
    }
  }

  const handleDeleteDocument = async (documentId: number) => {
    if (!userEmail) return
    
    try {
      const response = await fetch(
        `http://localhost:8000/api/portfolio/documents/${documentId}?email=${encodeURIComponent(userEmail)}`,
        { method: 'DELETE' }
      )
      
      const data = await response.json()
      
      if (data.success) {
        loadPortfolioData() // Reload to remove deleted file
        setMessage({ type: "success", text: "Document deleted successfully" })
      }
    } catch (error) {
      setMessage({ type: "error", text: "Error deleting document" })
    }
  }

  const handleSaveForm = async () => {
    if (!userEmail) return
    
    setSaving(true)
    setMessage(null)
    
    try {
      const formData = new FormData()
      formData.append('email', userEmail)
      formData.append('initials', formResponses.initials)
      formData.append('age', formResponses.age)
      formData.append('gender', formResponses.gender)
      formData.append('insurance', formResponses.insurance)
      formData.append('living', formResponses.living)
      formData.append('drug_allergies', formResponses.drugAllergies)
      formData.append('env_allergies', formResponses.envAllergies)
      formData.append('adr', formResponses.adr)
      formData.append('chief_complaint', formResponses.chiefComplaint)
      formData.append('history_illness', formResponses.historyIllness)
      formData.append('past_medical', formResponses.pastMedical)
      formData.append('family_history', formResponses.familyHistory)
      formData.append('tobacco', formResponses.tobacco.toString())
      formData.append('tobacco_details', formResponses.tobaccoDetails)
      formData.append('alcohol', formResponses.alcohol.toString())
      formData.append('alcohol_details', formResponses.alcoholDetails)
      formData.append('caffeine', formResponses.caffeine.toString())
      formData.append('caffeine_details', formResponses.caffeineDetails)
      formData.append('recreation', formResponses.recreation.toString())
      formData.append('recreation_details', formResponses.recreationDetails)
      formData.append('immunization_comments', formResponses.immunizationComments)
      formData.append('medications', formResponses.medications)
      formData.append('antibiotics', formResponses.antibiotics)
      
      const response = await fetch('http://localhost:8000/api/portfolio/form', {
        method: 'POST',
        body: formData,
      })
      
      const data = await response.json()
      
      if (data.success) {
        setMessage({ type: "success", text: t.saved })
        setIsEditMode(false) // Switch to view mode after saving
        setTimeout(() => setMessage(null), 3000) // Clear message after 3 seconds
      } else {
        setMessage({ type: "error", text: "Failed to save form" })
      }
    } catch (error) {
      setMessage({ type: "error", text: "Error saving form. Please try again." })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-12 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header Section */}
          <div className="mb-12 text-center">
            <h1 className="text-5xl font-bold text-foreground mb-2">{t.title}</h1>
            <p className="text-xl text-muted-foreground mb-4">{t.subtitle}</p>
            <p className="text-muted-foreground">{t.description}</p>
          </div>

          <div className="space-y-4">
            {/* Documents Upload Section */}
            <Card className="border-2 border-border hover:border-primary transition-colors cursor-pointer shadow-md hover:shadow-lg">
              <div
                onClick={() => setExpandedSection(expandedSection === "documents" ? null : "documents")}
                className="p-6 flex items-center justify-between bg-secondary hover:bg-secondary/80 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <FileText className="w-8 h-8 text-primary" />
                  <div className="text-left">
                    <h2 className="text-2xl font-bold text-foreground">{t.documentsTitle}</h2>
                    <p className="text-sm text-muted-foreground">{t.documentsDesc}</p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-6 h-6 text-primary transition-transform ${
                    expandedSection === "documents" ? "rotate-180" : ""
                  }`}
                />
              </div>

              {expandedSection === "documents" && (
                <CardContent className="pt-6 space-y-6 bg-card">
                  {/* Document Type Options */}
                  <div className="grid md:grid-cols-3 gap-4">
                    <Card className="bg-secondary border-2 border-border hover:border-primary transition-colors">
                      <CardContent className="pt-6 text-center">
                        <FileText className="w-8 h-8 text-primary mx-auto mb-2" />
                        <p className="font-semibold text-foreground mb-1">{t.bloodReports}</p>
                        <p className="text-xs text-muted-foreground">Lab test results</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-secondary border-2 border-border hover:border-accent transition-colors">
                      <CardContent className="pt-6 text-center">
                        <Activity className="w-8 h-8 text-accent mx-auto mb-2" />
                        <p className="font-semibold text-foreground mb-1">{t.xrays}</p>
                        <p className="text-xs text-muted-foreground">Radiography images</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-secondary border-2 border-border hover:border-primary transition-colors">
                      <CardContent className="pt-6 text-center">
                        <File className="w-8 h-8 text-primary mx-auto mb-2" />
                        <p className="font-semibold text-foreground mb-1">{t.other}</p>
                        <p className="text-xs text-muted-foreground">Medical records</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* File Upload Area */}
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center bg-muted hover:bg-muted/80 transition-colors">
                    <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-foreground font-semibold mb-2">{t.dragDrop}</p>
                    <p className="text-sm text-muted-foreground mb-4">{t.supportedFormats}</p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      onChange={handleFileSelect}
                      className="hidden"
                      accept=".pdf,.jpg,.png,.docx"
                    />
                    <Button 
                      onClick={handleSelectFilesClick}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      {t.selectFiles}
                    </Button>
                  </div>

                  {/* Message Display */}
                  {message && (
                    <div className={`p-3 rounded-lg ${
                      message.type === "success" 
                        ? "bg-green-50 dark:bg-green-950/20 border border-green-300 text-green-600 dark:text-green-400" 
                        : "bg-red-50 dark:bg-red-950/20 border border-red-300 text-red-600 dark:text-red-400"
                    }`}>
                      {message.text}
                    </div>
                  )}

                  {/* New Files to Upload */}
                  {files.length > 0 && (
                    <div className="bg-muted rounded-lg p-4">
                      <p className="font-semibold text-foreground mb-3">{files.length} file(s) ready to upload:</p>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {files.map((file, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between p-3 bg-card rounded border border-border"
                          >
                            <div className="flex items-center gap-3">
                              <File className="w-5 h-5 text-muted-foreground" />
                              <span className="text-sm text-foreground">{file.name}</span>
                            </div>
                            <button
                              onClick={() => removeFile(i)}
                              className="p-1 hover:bg-destructive/10 rounded transition-colors"
                            >
                              <X className="w-4 h-4 text-destructive" />
                            </button>
                          </div>
                        ))}
                      </div>
                      <Button
                        onClick={handleUploadFiles}
                        disabled={uploading}
                        className="w-full mt-4 bg-accent hover:bg-accent/90 text-accent-foreground"
                      >
                        {uploading ? t.saving : t.upload}
                      </Button>
                    </div>
                  )}

                  {/* Saved Documents List */}
                  {savedDocuments.length > 0 && (
                    <div className="bg-muted rounded-lg p-4">
                      <p className="font-semibold text-foreground mb-3">Saved Documents ({savedDocuments.length}):</p>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {savedDocuments.map((doc) => (
                          <div
                            key={doc.id}
                            className="flex items-center justify-between p-3 bg-card rounded border border-border"
                          >
                            <div className="flex items-center gap-3">
                              <File className="w-5 h-5 text-muted-foreground" />
                              <span className="text-sm text-foreground">{doc.file_name}</span>
                            </div>
                            <button
                              onClick={() => handleDeleteDocument(doc.id)}
                              className="p-1 hover:bg-destructive/10 rounded transition-colors"
                            >
                              <X className="w-4 h-4 text-destructive" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {files.length === 0 && savedDocuments.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">{t.noFiles}</p>
                  )}
                </CardContent>
              )}
            </Card>

            {/* Form Filling Section */}
            <Card className="border-2 border-border hover:border-primary transition-colors cursor-pointer shadow-md hover:shadow-lg">
              <div
                onClick={() => setExpandedSection(expandedSection === "form" ? null : "form")}
                className="p-6 flex items-center justify-between bg-secondary hover:bg-secondary/80 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Heart className="w-8 h-8 text-primary" />
                  <div className="text-left">
                    <h2 className="text-2xl font-bold text-foreground">{t.formTitle}</h2>
                    <p className="text-sm text-muted-foreground">{t.formDesc}</p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-6 h-6 text-primary transition-transform ${
                    expandedSection === "form" ? "rotate-180" : ""
                  }`}
                />
              </div>

              {expandedSection === "form" && (
                <CardContent className="pt-6 space-y-6 bg-card">
                  {/* View Mode Header - Show Edit Button if data exists */}
                  {formResponses.initials && !isEditMode && (
                    <div className="flex justify-end mb-4">
                      <Button
                        onClick={() => setIsEditMode(true)}
                        className="bg-primary hover:bg-primary/90 gap-2"
                      >
                        <Edit className="w-4 h-4" />
                        Edit Form
                      </Button>
                    </div>
                  )}

                  {/* READ-ONLY VIEW MODE - Beautiful Display */}
                  {formResponses.initials && !isEditMode ? (
                    <div className="space-y-6">
                      {/* Patient Information */}
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 rounded-lg p-6 border-l-4 border-primary shadow-sm">
                        <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                          <Heart className="w-6 h-6 text-primary" />
                          {t.patientInfo}
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.patientInitials}</p>
                            <p className="text-base font-medium text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border">{formResponses.initials}</p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.age}</p>
                            <p className="text-base font-medium text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border">{formResponses.age}</p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.gender}</p>
                            <p className="text-base font-medium text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border capitalize">{formResponses.gender}</p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.insurance}</p>
                            <p className="text-base font-medium text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border">{formResponses.insurance}</p>
                          </div>
                          <div className="md:col-span-2">
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.living}</p>
                            <p className="text-base font-medium text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border">{formResponses.living}</p>
                          </div>
                        </div>
                      </div>

                      {/* Allergies */}
                      <div className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 rounded-lg p-6 border-l-4 border-destructive shadow-sm">
                        <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                          <AlertCircle className="w-6 h-6 text-destructive" />
                          {t.allergies}
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.drugAllergies}</p>
                            <p className="text-base text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border whitespace-pre-wrap">{formResponses.drugAllergies}</p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.envAllergies}</p>
                            <p className="text-base text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border whitespace-pre-wrap">{formResponses.envAllergies}</p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.adrAllergies}</p>
                            <p className="text-base text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border whitespace-pre-wrap">{formResponses.adr}</p>
                          </div>
                        </div>
                      </div>

                      {/* Medical Information */}
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-lg p-6 border-l-4 border-accent shadow-sm">
                        <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                          <FileText className="w-6 h-6 text-accent" />
                          {t.medicalInfo}
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.chiefComplaint}</p>
                            <p className="text-base text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border whitespace-pre-wrap">{formResponses.chiefComplaint}</p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.historyIllness}</p>
                            <p className="text-base text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border whitespace-pre-wrap">{formResponses.historyIllness}</p>
                          </div>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm font-semibold text-muted-foreground mb-1">{t.pastMedical}</p>
                              <p className="text-base text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border whitespace-pre-wrap">{formResponses.pastMedical}</p>
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-muted-foreground mb-1">{t.familyHistory}</p>
                              <p className="text-base text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border whitespace-pre-wrap">{formResponses.familyHistory}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Social History */}
                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-lg p-6 border-l-4 border-primary shadow-sm">
                        <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                          <Users className="w-6 h-6 text-primary" />
                          {t.socialHistory}
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.tobacco}</p>
                            <p className="text-base font-medium text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border">
                              {formResponses.tobacco ? "Yes" : "No"}
                              {formResponses.tobacco && formResponses.tobaccoDetails && (
                                <span className="block mt-2 text-sm text-muted-foreground">{formResponses.tobaccoDetails}</span>
                              )}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.alcohol}</p>
                            <p className="text-base font-medium text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border">
                              {formResponses.alcohol ? "Yes" : "No"}
                              {formResponses.alcohol && formResponses.alcoholDetails && (
                                <span className="block mt-2 text-sm text-muted-foreground">{formResponses.alcoholDetails}</span>
                              )}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.caffeine}</p>
                            <p className="text-base font-medium text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border">
                              {formResponses.caffeine ? "Yes" : "No"}
                              {formResponses.caffeine && formResponses.caffeineDetails && (
                                <span className="block mt-2 text-sm text-muted-foreground">{formResponses.caffeineDetails}</span>
                              )}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.recreation}</p>
                            <p className="text-base font-medium text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border">
                              {formResponses.recreation ? "Yes" : "No"}
                              {formResponses.recreation && formResponses.recreationDetails && (
                                <span className="block mt-2 text-sm text-muted-foreground">{formResponses.recreationDetails}</span>
                              )}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Immunization */}
                      <div className="bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-950/20 dark:to-amber-950/20 rounded-lg p-6 border-l-4 border-accent shadow-sm">
                        <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                          <FileText className="w-6 h-6 text-accent" />
                          {t.immunization}
                        </h3>
                        <div>
                          <p className="text-sm font-semibold text-muted-foreground mb-1">{t.immunizationComments}</p>
                          <p className="text-base text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border whitespace-pre-wrap">{formResponses.immunizationComments}</p>
                        </div>
                      </div>

                      {/* Medications */}
                      <div className="bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-950/20 dark:to-teal-950/20 rounded-lg p-6 border-l-4 border-primary shadow-sm">
                        <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                          <Pill className="w-6 h-6 text-primary" />
                          {t.medications}
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.medicationName}</p>
                            <p className="text-base text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border whitespace-pre-wrap">{formResponses.medications}</p>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-1">{t.antibiotics}</p>
                            <p className="text-base text-foreground bg-white dark:bg-gray-800 p-3 rounded-lg border border-border whitespace-pre-wrap">{formResponses.antibiotics}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* EDIT MODE - Original Form */
                    <>
                      {/* Patient Information */}
                      <div className="bg-secondary rounded-lg p-4 border-l-4 border-primary">
                    <h3 className="text-lg font-bold text-foreground mb-4">{t.patientInfo}</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">{t.patientInitials}</label>
                        <input
                          type="text"
                          value={formResponses.initials}
                          onChange={(e) => handleFormChange("initials", e.target.value)}
                          placeholder={t.formPlaceholder}
                          className="w-full p-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">{t.age}</label>
                        <input
                          type="number"
                          value={formResponses.age}
                          onChange={(e) => handleFormChange("age", e.target.value)}
                          placeholder={t.formPlaceholder}
                          className="w-full p-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">{t.gender}</label>
                        <div className="flex gap-4">
                          <label className="flex items-center gap-2">
                            <input
                              type="radio"
                              checked={formResponses.gender === "male"}
                              onChange={() => handleFormChange("gender", "male")}
                              className="rounded"
                            />
                            <span className="text-foreground">{t.male}</span>
                          </label>
                          <label className="flex items-center gap-2">
                            <input
                              type="radio"
                              checked={formResponses.gender === "female"}
                              onChange={() => handleFormChange("gender", "female")}
                              className="rounded"
                            />
                            <span className="text-foreground">{t.female}</span>
                          </label>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">{t.insurance}</label>
                        <input
                          type="text"
                          value={formResponses.insurance}
                          onChange={(e) => handleFormChange("insurance", e.target.value)}
                          placeholder={t.detailsPlaceholder}
                          className="w-full p-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                        />
                      </div>
                    </div>
                    <div className="mt-4">
                      <label className="block text-sm font-semibold text-foreground mb-2">{t.living}</label>
                      <input
                        type="text"
                        value={formResponses.living}
                        onChange={(e) => handleFormChange("living", e.target.value)}
                        placeholder={t.detailsPlaceholder}
                        className="w-full p-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                      />
                    </div>
                  </div>

                  {/* Allergies */}
                  <div className="bg-secondary rounded-lg p-4 border-l-4 border-destructive">
                    <h3 className="text-lg font-bold text-foreground mb-4">{t.allergies}</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">{t.drugAllergies}</label>
                        <textarea
                          value={formResponses.drugAllergies}
                          onChange={(e) => handleFormChange("drugAllergies", e.target.value)}
                          placeholder={t.detailsPlaceholder}
                          rows={2}
                          className="w-full p-2 border border-border rounded-lg focus:ring-2 focus:ring-destructive focus:border-transparent bg-background text-foreground"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">{t.envAllergies}</label>
                        <textarea
                          value={formResponses.envAllergies}
                          onChange={(e) => handleFormChange("envAllergies", e.target.value)}
                          placeholder={t.detailsPlaceholder}
                          rows={2}
                          className="w-full p-2 border border-border rounded-lg focus:ring-2 focus:ring-destructive focus:border-transparent bg-background text-foreground"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">{t.adrAllergies}</label>
                        <textarea
                          value={formResponses.adr}
                          onChange={(e) => handleFormChange("adr", e.target.value)}
                          placeholder={t.detailsPlaceholder}
                          rows={2}
                          className="w-full p-2 border border-border rounded-lg focus:ring-2 focus:ring-destructive focus:border-transparent bg-background text-foreground"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Medical Information */}
                  <div className="bg-secondary rounded-lg p-4 border-l-4 border-accent">
                    <h3 className="text-lg font-bold text-foreground mb-4">{t.medicalInfo}</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">{t.chiefComplaint}</label>
                        <textarea
                          value={formResponses.chiefComplaint}
                          onChange={(e) => handleFormChange("chiefComplaint", e.target.value)}
                          placeholder={t.detailsPlaceholder}
                          rows={2}
                          className="w-full p-2 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-background text-foreground"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">{t.historyIllness}</label>
                        <textarea
                          value={formResponses.historyIllness}
                          onChange={(e) => handleFormChange("historyIllness", e.target.value)}
                          placeholder={t.detailsPlaceholder}
                          rows={2}
                          className="w-full p-2 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-background text-foreground"
                        />
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">{t.pastMedical}</label>
                          <textarea
                            value={formResponses.pastMedical}
                            onChange={(e) => handleFormChange("pastMedical", e.target.value)}
                            placeholder={t.detailsPlaceholder}
                            rows={2}
                            className="w-full p-2 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-background text-foreground"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">{t.familyHistory}</label>
                          <textarea
                            value={formResponses.familyHistory}
                            onChange={(e) => handleFormChange("familyHistory", e.target.value)}
                            placeholder={t.detailsPlaceholder}
                            rows={2}
                            className="w-full p-2 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-background text-foreground"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Social History */}
                  <div className="bg-secondary rounded-lg p-4 border-l-4 border-primary">
                    <h3 className="text-lg font-bold text-foreground mb-4">{t.socialHistory}</h3>
                    <div className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">{t.tobacco}</label>
                          <div className="flex gap-4">
                            <label className="flex items-center gap-2">
                              <input
                                type="radio"
                                checked={formResponses.tobacco === true}
                                onChange={() => handleFormChange("tobacco", true)}
                                className="rounded"
                              />
                              <span className="text-foreground">{t.tbYes}</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="radio"
                                checked={formResponses.tobacco === false}
                                onChange={() => handleFormChange("tobacco", false)}
                                className="rounded"
                              />
                              <span className="text-foreground">{t.tbNo}</span>
                            </label>
                          </div>
                          {formResponses.tobacco && (
                            <textarea
                              value={formResponses.tobaccoDetails}
                              onChange={(e) => handleFormChange("tobaccoDetails", e.target.value)}
                              placeholder={t.tbPacksPerDay}
                              rows={2}
                              className="w-full p-2 border border-border rounded-lg mt-2 focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                            />
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">{t.alcohol}</label>
                          <div className="flex gap-4">
                            <label className="flex items-center gap-2">
                              <input
                                type="radio"
                                checked={formResponses.alcohol === true}
                                onChange={() => handleFormChange("alcohol", true)}
                                className="rounded"
                              />
                              <span className="text-foreground">{t.tbYes}</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="radio"
                                checked={formResponses.alcohol === false}
                                onChange={() => handleFormChange("alcohol", false)}
                                className="rounded"
                              />
                              <span className="text-foreground">{t.tbNo}</span>
                            </label>
                          </div>
                          {formResponses.alcohol && (
                            <textarea
                              value={formResponses.alcoholDetails}
                              onChange={(e) => handleFormChange("alcoholDetails", e.target.value)}
                              placeholder={t.alcConsumption}
                              rows={2}
                              className="w-full p-2 border border-border rounded-lg mt-2 focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                            />
                          )}
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">{t.caffeine}</label>
                          <div className="flex gap-4">
                            <label className="flex items-center gap-2">
                              <input
                                type="radio"
                                checked={formResponses.caffeine === true}
                                onChange={() => handleFormChange("caffeine", true)}
                                className="rounded"
                              />
                              <span className="text-foreground">{t.tbYes}</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="radio"
                                checked={formResponses.caffeine === false}
                                onChange={() => handleFormChange("caffeine", false)}
                                className="rounded"
                              />
                              <span className="text-foreground">{t.tbNo}</span>
                            </label>
                          </div>
                          {formResponses.caffeine && (
                            <textarea
                              value={formResponses.caffeineDetails}
                              onChange={(e) => handleFormChange("caffeineDetails", e.target.value)}
                              placeholder={t.cafConsumption}
                              rows={2}
                              className="w-full p-2 border border-border rounded-lg mt-2 focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                            />
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">{t.recreation}</label>
                          <div className="flex gap-4">
                            <label className="flex items-center gap-2">
                              <input
                                type="radio"
                                checked={formResponses.recreation === true}
                                onChange={() => handleFormChange("recreation", true)}
                                className="rounded"
                              />
                              <span className="text-foreground">{t.tbYes}</span>
                            </label>
                            <label className="flex items-center gap-2">
                              <input
                                type="radio"
                                checked={formResponses.recreation === false}
                                onChange={() => handleFormChange("recreation", false)}
                                className="rounded"
                              />
                              <span className="text-foreground">{t.tbNo}</span>
                            </label>
                          </div>
                          {formResponses.recreation && (
                            <textarea
                              value={formResponses.recreationDetails}
                              onChange={(e) => handleFormChange("recreationDetails", e.target.value)}
                              placeholder={t.detailsPlaceholder}
                              rows={2}
                              className="w-full p-2 border border-border rounded-lg mt-2 focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Immunization */}
                  <div className="bg-secondary rounded-lg p-4 border-l-4 border-accent">
                    <h3 className="text-lg font-bold text-foreground mb-4">{t.immunization}</h3>
                    <label className="block text-sm font-semibold text-foreground mb-2">{t.immunizationComments}</label>
                    <textarea
                      value={formResponses.immunizationComments}
                      onChange={(e) => handleFormChange("immunizationComments", e.target.value)}
                      placeholder={t.detailsPlaceholder}
                      rows={3}
                      className="w-full p-2 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-background text-foreground"
                    />
                  </div>

                  {/* Medications */}
                  <div className="bg-secondary rounded-lg p-4 border-l-4 border-primary">
                    <h3 className="text-lg font-bold text-foreground mb-4">{t.medications}</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">{t.medicationName}</label>
                        <textarea
                          value={formResponses.medications}
                          onChange={(e) => handleFormChange("medications", e.target.value)}
                          placeholder={t.medicationDetails}
                          rows={3}
                          className="w-full p-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">{t.antibiotics}</label>
                        <textarea
                          value={formResponses.antibiotics}
                          onChange={(e) => handleFormChange("antibiotics", e.target.value)}
                          placeholder={t.detailsPlaceholder}
                          rows={2}
                          className="w-full p-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                        />
                      </div>
                    </div>
                  </div>

                      {/* Message Display */}
                      {message && (
                        <div className={`p-3 rounded-lg ${
                          message.type === "success" 
                            ? "bg-green-50 dark:bg-green-950/20 border border-green-300 text-green-600 dark:text-green-400" 
                            : "bg-red-50 dark:bg-red-950/20 border border-red-300 text-red-600 dark:text-red-400"
                        }`}>
                          {message.text}
                        </div>
                      )}

                      {/* Save Button */}
                      <div className="flex gap-3">
                        <Button
                          onClick={handleSaveForm}
                          disabled={saving}
                          className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3"
                        >
                          {saving ? t.saving : t.save}
                        </Button>
                        {formResponses.initials && (
                          <Button
                            onClick={() => {
                              setIsEditMode(false)
                              setMessage(null)
                            }}
                            variant="outline"
                            className="px-6"
                          >
                            Cancel
                          </Button>
                        )}
                      </div>
                    </>
                  )}
                </CardContent>
              )}
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
