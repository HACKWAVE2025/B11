"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function DiaryLoginPage() {
  const router = useRouter()

  // Redirect to main login page
  useEffect(() => {
    router.replace('/login')
  }, [router])

  return null
}

