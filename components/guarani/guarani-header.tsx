"use client"

import Image from "next/image"
import { Mail, ChevronDown, User } from "lucide-react"

interface GuaraniHeaderProps {
  userName?: string
  propuesta?: string
}

export function GuaraniHeader({ 
  userName = "YACO NAPOLEON ROMANO", 
  propuesta = "Licenciatura en ciencias de la computaci...",
}: GuaraniHeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200">
      {/* Top Header */}
      <div className="flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image 
            src="/images/logo.png" 
            alt="UNC Guaraní" 
            width={280} 
            height={50}
            className="h-12 w-auto"
          />
        </div>

        {/* Right side - User info */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-gray-500" />
            <span className="bg-[#2a9fd6] text-white text-xs px-1.5 py-0.5 rounded">0</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-700">
            <User className="w-4 h-4" />
            <span>{userName}</span>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Propuesta row */}
      <div className="flex justify-end px-4 pb-2">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-600">Propuesta:</span>
          <button className="flex items-center gap-1 bg-gray-100 border border-gray-300 px-3 py-1.5 rounded text-gray-700 min-w-[280px] justify-between">
            <span className="truncate">{propuesta}</span>
            <ChevronDown className="w-4 h-4 flex-shrink-0" />
          </button>
        </div>
      </div>
    </header>
  )
}
