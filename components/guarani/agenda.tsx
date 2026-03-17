"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react"

interface MateriaHorario {
  codigo: string
  nombre: string
  color: string
}

const materiasHorario: MateriaHorario[] = [
  { codigo: "03-00971", nombre: "Computación y Sociedad", color: "bg-orange-400" },
  { codigo: "03-00145", nombre: "REDES Y SISTEMAS", color: "bg-blue-400" },
  { codigo: "03-00143", nombre: "MATEMAT. DISCRETA II", color: "bg-sky-400" },
  { codigo: "03-00970", nombre: "Introd. a la Didáctica de la Computación y la I.A.", color: "bg-pink-400" }
]

// Schedule grid data structure
const scheduleData = {
  "Enero - Abril": {
    "9 - 13 hs": {
      lu: ["bg-orange-400"],
      ma: [],
      mi: ["bg-blue-400"],
      ju: [],
      vi: ["bg-sky-400"],
      sa: []
    },
    "14 - 18 hs": {
       lu: ["bg-orange-400"],
      ma: [],
      mi: ["bg-blue-400"],
      ju: [],
      vi: ["bg-sky-400"],
      sa: []
    },
    "18 - 20 hs": {
      lu: [],
      ma: [],
      mi: [],
      ju: [],
      vi: ["bg-pink-400"],
      sa: []
    }
  },
  "Mayo - Agosto": {
    "9 - 13 hs": {
      lu: ["bg-orange-400"],
      ma: [],
      mi: ["bg-blue-400"],
      ju: [],
      vi: ["bg-sky-400"],
      sa: []
    },
    "14 - 18 hs": {
       lu: ["bg-orange-400"],
      ma: [],
      mi: ["bg-blue-400"],
      ju: [],
      vi: ["bg-sky-400"],
      sa: []
    },
    "18 - 20 hs": {
      lu: [],
      ma: [],
      mi: [],
      ju: [],
      vi: ["bg-pink-400"],
      sa: []
    }
  }
}

const days = ["lu", "ma", "mi", "ju", "vi", "sá"]
const timeSlots = ["9 - 13 hs", "14 - 18 hs", "18 - 20 hs"]

export function Agenda() {
  const [viewMode, setViewMode] = useState<"cuatrimestre" | "mes">("cuatrimestre")

  const quarterNames = ["Enero - Abril", "Mayo - Agosto"]
  const monthGroups = ["Marzo", "Abril", "Mayo", "Junio"]

  const renderSchedule = (range: keyof typeof scheduleData) => (
    <>
      <h3 className="text-sm font-medium text-gray-700 mb-2">{range}</h3>
      <table className="w-full border-collapse text-xs">
        <thead>
          <tr>
            <th className="border border-gray-300 px-2 py-1 bg-gray-50"></th>
            {days.map(day => (
              <th key={day} className="border border-gray-300 px-2 py-1 bg-gray-50 font-normal">{day}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {timeSlots.map(slot => (
            <tr key={slot}>
              <td className="border border-gray-300 px-2 py-1 text-gray-600 whitespace-nowrap">{slot}</td>
              {days.map(day => {
                const slotKey = slot as keyof typeof scheduleData[typeof range]
                const dayKey = day === "sá" ? "sa" : day
                const colors = scheduleData[range][slotKey]?.[dayKey as keyof typeof scheduleData[typeof range]["9 - 18 hs"]] || []
                return (
                  <td key={day} className="border border-gray-300 p-0.5">
                    <div className="flex flex-wrap gap-0.5">
                      {colors.map((color, idx) => (
                        <div key={idx} className={`w-4 h-4 ${color} rounded-sm`}></div>
                      ))}
                    </div>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )

  return (
    <div className="p-6 bg-white border border-gray-200 rounded m-6">
      <h2 className="text-xl text-gray-700 font-normal mb-4">Agenda</h2>
      
      {/* Cuatrimestre/Mes selector */}
      <div className="mb-6">
        <div className="relative inline-block w-full max-w-md">
          <select
            value={viewMode}
            onChange={(event) => setViewMode(event.target.value as "cuatrimestre" | "mes")}
            className="w-full px-3 py-2 border border-gray-300 rounded appearance-none bg-white text-sm"
          >
            <option value="cuatrimestre">Cuatrimestre</option>
            <option value="mes">Mes</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
        </div>
      </div>

      {/* Schedule grids */}
      {viewMode === "cuatrimestre" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6">
          {quarterNames.map((quarter) => (
            <div key={quarter}>{renderSchedule(quarter as keyof typeof scheduleData)}</div>
          ))}
        </div>
      ) : (
        <div className="space-y-4 mb-6">
          <div className="border border-gray-200 rounded p-3">
            <h3 className="text-base font-medium text-gray-700 mb-2">Marzo - Junio (Mes)</h3>
            <div className="grid grid-cols-2 gap-3">
              {monthGroups.map((month) => (
                <div key={month} className="border border-gray-200 rounded p-2">
                  <h4 className="text-sm font-medium text-gray-700 mb-1">{month}</h4>
                  {renderSchedule("Enero - Abril")}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Materias legend */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Materias:</h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-3">
          {materiasHorario.map((materia, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs text-gray-700 border border-gray-200 rounded p-2">
              <span className={`w-3 h-3 ${materia.color} rounded`} />
              <span className="truncate">({materia.codigo}) {materia.nombre}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation buttons */}
      <div className="flex justify-between mb-8">
        <button className="p-2 border border-gray-300 rounded hover:bg-gray-50">
          <ChevronLeft className="w-4 h-4 text-gray-600" />
        </button>
        <button className="p-2 border border-gray-300 rounded hover:bg-gray-50">
          <ChevronRight className="w-4 h-4 text-gray-600" />
        </button>
      </div>

      {/* Inscripción a exámenes */}
      <div className="border-t border-gray-200 pt-6">
        <h2 className="text-xl text-gray-700 font-normal mb-2">Inscripción a exámenes</h2>
        <p className="text-sm text-gray-600">
          Los exámenes a los que te <a href="#" className="text-[#2a9fd6] hover:underline">inscribas</a> aparecerán aquí.
        </p>
      </div>
    </div>
  )
}
