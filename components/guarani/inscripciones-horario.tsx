"use client"

import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react"

interface MateriaHorario {
  codigo: string
  nombre: string
  color: string
}

const materiasHorario: MateriaHorario[] = [
  { codigo: "03-00971", nombre: "Computación y Sociedad", color: "bg-orange-400" },
  { codigo: "03-00145", nombre: "ALG. Y ESTR. DAT. II", color: "bg-blue-400" },
  { codigo: "03-00055", nombre: "ALGEBRA", color: "bg-green-500" },
  { codigo: "03-00147", nombre: "ORG. DEL COMPUTADOR", color: "bg-yellow-400" },
  { codigo: "03-00143", nombre: "MATEMAT. DISCRETA II", color: "bg-sky-400" },
  { codigo: "03-00970", nombre: "Introd. a la Didáctica de la Computación y la I.A.", color: "bg-pink-400" }
]

// Schedule grid data structure
const scheduleData = {
  "Enero - Abril": {
    "8 - 16 hs": {
      lu: ["bg-orange-400"],
      ma: ["bg-blue-400", "bg-green-500"],
      mi: ["bg-yellow-400", "bg-sky-400", "bg-green-500"],
      ju: ["bg-blue-400", "bg-sky-400"],
      vi: ["bg-yellow-400"],
      sa: []
    },
    "16 - 24 hs": {
      lu: [],
      ma: ["bg-sky-400"],
      mi: ["bg-orange-400", "bg-pink-400"],
      ju: ["bg-pink-400"],
      vi: [],
      sa: []
    }
  },
  "Mayo - Agosto": {
    "8 - 16 hs": {
      lu: ["bg-orange-400"],
      ma: ["bg-blue-400", "bg-green-500"],
      mi: ["bg-yellow-400", "bg-sky-400", "bg-green-500"],
      ju: ["bg-blue-400", "bg-sky-400"],
      vi: ["bg-yellow-400"],
      sa: []
    },
    "16 - 24 hs": {
      lu: ["bg-orange-400"],
      ma: ["bg-sky-400"],
      mi: ["bg-orange-400", "bg-pink-400"],
      ju: ["bg-pink-400"],
      vi: [],
      sa: ["bg-green-500"]
    }
  }
}

const days = ["lu", "ma", "mi", "ju", "vi", "sá"]
const timeSlots = ["0 - 8 hs", "8 - 16 hs", "16 - 24 hs"]

export function InscripcionesHorario() {
  return (
    <div className="p-6 bg-white border border-gray-200 rounded m-6">
      <h2 className="text-xl text-gray-700 font-normal mb-4">Inscripciones</h2>
      
      {/* Cuatrimestre selector */}
      <div className="mb-6">
        <div className="relative inline-block w-full max-w-md">
          <select className="w-full px-3 py-2 border border-gray-300 rounded appearance-none bg-white text-sm">
            <option>Cuatrimestre</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
        </div>
      </div>

      {/* Schedule grids */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6">
        {/* Enero - Abril */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Enero - Abril</h3>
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
                    const slotKey = slot as keyof typeof scheduleData["Enero - Abril"]
                    const dayKey = day === "sá" ? "sa" : day
                    const colors = scheduleData["Enero - Abril"][slotKey]?.[dayKey as keyof typeof scheduleData["Enero - Abril"]["8 - 16 hs"]] || []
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
        </div>

        {/* Septiembre - Diciembre */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Septiembre - Diciembre</h3>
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
                  {days.map(day => (
                    <td key={day} className="border border-gray-300 p-1"></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mayo - Agosto */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6">
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Mayo - Agosto</h3>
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
                    const slotKey = slot as keyof typeof scheduleData["Mayo - Agosto"]
                    const dayKey = day === "sá" ? "sa" : day
                    const colors = scheduleData["Mayo - Agosto"][slotKey]?.[dayKey as keyof typeof scheduleData["Mayo - Agosto"]["8 - 16 hs"]] || []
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
        </div>

        {/* Materias legend */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Materias:</h3>
          <div className="space-y-1">
            {materiasHorario.map((materia, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm">
                <div className={`w-3 h-3 ${materia.color} rounded-sm flex-shrink-0`}></div>
                <span>({materia.codigo}) {materia.nombre}</span>
              </div>
            ))}
          </div>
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
