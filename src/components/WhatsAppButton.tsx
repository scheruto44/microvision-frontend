import { MessageCircle } from "lucide-react"
import { COMPANY } from "../data"

interface WhatsAppButtonProps {
  message?: string
  label?: string
  variant?: "primary" | "outline" | "fab"
  className?: string
}

export default function WhatsAppButton({
  message = "Hello Microvision, I would like to enquire about your medical and laboratory equipment.",
  label = "Chat on WhatsApp",
  variant = "outline",
  className = "",
}: WhatsAppButtonProps) {
  const url = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`

  if (variant === "fab") {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105 ${className}`}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    )
  }

  if (variant === "primary") {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-3 rounded-lg transition-colors ${className}`}
      >
        <MessageCircle size={18} />
        {label}
      </a>
    )
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 border border-slate-200 hover:border-green-300 hover:bg-green-50 text-slate-700 hover:text-green-700 font-medium px-5 py-3 rounded-lg transition-colors ${className}`}
    >
      <MessageCircle size={18} />
      {label}
    </a>
  )
}
