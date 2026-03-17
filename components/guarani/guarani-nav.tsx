"use client"

import { ChevronDown, Check } from "lucide-react"
import { useState } from "react"

interface NavItem {
  label: string
  tabKey?: string
  active?: boolean
  hasDropdown?: boolean
  dropdownItems?: { label: string; tabKey: string }[]
}

interface GuaraniNavProps {
  activeTab?: string
  onTabChange?: (tab: string) => void
}

export function GuaraniNav({ activeTab = "inscripcion-materias", onTabChange }: GuaraniNavProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false)
  
  const currentProfile = activeTab === "cursos" ? "Cursos" : "Alumno"

  const navItems: NavItem[] = [
    { label: "Inscripción a Materias", tabKey: "inscripcion-materias" },
    { label: "Inscripción a Exámenes", tabKey: "inscripcion-examenes" },
    { 
      label: "Reportes", 
      hasDropdown: true,
      dropdownItems: [
        { label: "Agenda", tabKey: "agenda" },
        { label: "Historia académica", tabKey: "historia" },
        { label: "Inasistencias", tabKey: "inasistencias" },
        { label: "Mis inscripciones", tabKey: "inscripciones" },
        { label: "Cronograma de evaluaciones", tabKey: "cronograma" },
        { label: "Oferta de comisiones", tabKey: "oferta" },
        { label: "Plan de estudios", tabKey: "plan" },
        { label: "Seguimiento de Solicitud de Título", tabKey: "titulo" },
        { label: "Seguimiento de Solicitud de Título en la Secretaría de Educación", tabKey: "titulo-educacion" },
        { label: "Seguimiento de Tesis", tabKey: "tesis" },
        { label: "Reporte de Solicitudes de Readmisión", tabKey: "readmision" }
      ]
    },
    { label: "Encuestas", tabKey: "encuestas", hasDropdown: false },
    { label: "Trámites", tabKey: "tramites", hasDropdown: false },
    { label: "Cursos", tabKey: "cursos" },
  ]

  const isTabActive = (item: NavItem) => {
    if (item.tabKey === activeTab) return true
    if (item.dropdownItems) {
      return item.dropdownItems.some(dropdownItem => dropdownItem.tabKey === activeTab)
    }
    return false
  }

  return (
    <nav className="bg-[#f5f5f5] border-b border-gray-300">
      <div className="flex items-center justify-between">
        <ul className="flex">
          {navItems.map((item, index) => {
            const isActive = isTabActive(item)
            return (
              <li key={index} className="relative">
                <button
                  className={`flex items-center gap-1 px-4 py-2.5 text-sm transition-colors ${
                    isActive 
                      ? "bg-[#2a9fd6] text-white" 
                      : "text-gray-600 hover:bg-gray-200"
                  }`}
                  onClick={() => {
                    if (item.hasDropdown && item.dropdownItems) {
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    } else if (item.tabKey && onTabChange) {
                      onTabChange(item.tabKey)
                      setOpenDropdown(null)
                    }
                  }}
                  onMouseEnter={() => item.hasDropdown && item.dropdownItems && setOpenDropdown(item.label)}
                  onMouseLeave={() => item.hasDropdown && item.dropdownItems && setOpenDropdown(null)}
                >
                  {item.label}
                  {item.hasDropdown && <ChevronDown className="w-3 h-3" />}
                </button>
                
                {/* Dropdown */}
                {item.hasDropdown && item.dropdownItems && openDropdown === item.label && (
                  <div 
                    className="absolute left-0 top-full bg-white border border-gray-200 shadow-lg z-50 min-w-[300px]"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
                      <button
                        key={dropdownIndex}
                        onClick={() => {
                          if (onTabChange) {
                            onTabChange(dropdownItem.tabKey)
                          }
                          setOpenDropdown(null)
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 border-b border-gray-100 last:border-b-0"
                      >
                        {dropdownItem.label}
                      </button>
                    ))}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
        
        <div className="relative">
          <button 
            className="flex items-center gap-1 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-200"
            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
          >
            <span>Perfil: {currentProfile}</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          
          {profileDropdownOpen && (
            <div 
              className="absolute right-0 top-full bg-white border border-gray-200 shadow-lg z-50 min-w-[140px]"
            >
              <button
                onClick={() => {
                  if (onTabChange) onTabChange("inscripcion-materias")
                  setProfileDropdownOpen(false)
                }}
                className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 border-b border-gray-100"
              >
                {currentProfile === "Alumno" && <Check className="w-3 h-3" />}
                {currentProfile !== "Alumno" && <span className="w-3" />}
                Alumno
              </button>
              <button
                onClick={() => {
                  if (onTabChange) onTabChange("cursos")
                  setProfileDropdownOpen(false)
                }}
                className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                {currentProfile === "Cursos" && <Check className="w-3 h-3" />}
                {currentProfile !== "Cursos" && <span className="w-3" />}
                Cursos
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
