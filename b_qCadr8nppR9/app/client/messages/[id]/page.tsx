"use client"

import { redirect } from "next/navigation"

export default function MessageDetailPage() {
  // Redirect to main messages page - the conversation is selected via state
  redirect("/client/messages")
}
