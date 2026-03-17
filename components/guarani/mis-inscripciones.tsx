"use client"

import { FileText } from "lucide-react"

interface Inscripcion {
  fechaInscripcion: string
  año: number
  periodoLectivo: string
  propuesta: string
  actividad: string
  codigo: string
  comision: string
  subcomision: string
  turno: string
  catedra: string
  ubicacion: string
  estado: string
  hasMoodle: boolean
}

const inscripciones: Inscripcion[] = [
  {
    fechaInscripcion: "08/03/2026 14:03",
    año: 2026,
    periodoLectivo: "03-1º cuatrimestre - FAMAF",
    propuesta: "Lic. en Cs. Computación",
    actividad: "REDES Y SISTEMAS",
    codigo: "03-00147",
    comision: "Única",
    subcomision: "No tiene",
    turno: "Mañana - Tarde",
    catedra: "Sin definir",
    ubicacion: "Sede Unica Famaf",
    estado: "Aceptada",
    hasMoodle: true
  },
  {
    fechaInscripcion: "08/03/2026 14:03",
    año: 2026,
    periodoLectivo: "03-1º cuatrimestre - FAMAF",
    propuesta: "Lic. en Cs. Computación",
    actividad: "MATEMATICA DISCRETA II",
    codigo: "03-00143",
    comision: "Única LCC",
    subcomision: "No tiene",
    turno: "Mañana - Tarde",
    catedra: "Sin definir",
    ubicacion: "Sede Unica Famaf",
    estado: "Aceptada",
    hasMoodle: true
  },
  {
    fechaInscripcion: "08/03/2026 14:03",
    año: 2026,
    periodoLectivo: "03-1º cuatrimestre - FAMAF",
    propuesta: "Lic. en Cs. Computación",
    actividad: "INTRODUCCIÓN A LA DIDÁCTICA DE LA COMPUTACIÓN Y LA INTELIGENCIA ARTIFICIAL",
    codigo: "03-00970",
    comision: "Optativa LCC",
    subcomision: "No tiene",
    turno: "Tarde",
    catedra: "Sin definir",
    ubicacion: "Sede Unica Famaf",
    estado: "Aceptada",
    hasMoodle: false
  },
  {
    fechaInscripcion: "08/03/2026 14:01",
    año: 2026,
    periodoLectivo: "03-1º cuatrimestre - FAMAF",
    propuesta: "Lic. en Cs. Computación",
    actividad: "COMPUTACIÓN Y SOCIEDAD",
    codigo: "03-00971",
    comision: "Optativa LCC",
    subcomision: "No tiene",
    turno: "Mañana - Tarde",
    catedra: "Sin definir",
    ubicacion: "Sede Unica Famaf",
    estado: "Aceptada",
    hasMoodle: false
  }
]

export function MisInscripciones() {
  return (
    <div className="p-6">
      <h1 className="text-2xl text-[#2a9fd6] font-normal mb-6">Mis inscripciones</h1>
      
      {/* Cursadas Section */}
      <div className="mb-8">
        <h2 className="text-sm font-normal mb-2">
          Cursadas - <a href="#" className="text-[#2a9fd6] hover:underline">Períodos lectivos vigentes</a>
        </h2>
        
        <label className="flex items-center gap-2 text-sm mb-4">
          <input type="checkbox" className="accent-[#2a9fd6]" />
          <span>Inscripciones históricas</span>
        </label>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-[#2a9fd6] text-white">
                <th className="border border-[#1a7fa6] px-3 py-2 text-left font-medium">Fecha inscripción</th>
                <th className="border border-[#1a7fa6] px-3 py-2 text-left font-medium">Año</th>
                <th className="border border-[#1a7fa6] px-3 py-2 text-left font-medium">Período lectivo</th>
                <th className="border border-[#1a7fa6] px-3 py-2 text-left font-medium">Propuesta</th>
                <th className="border border-[#1a7fa6] px-3 py-2 text-left font-medium">Actividad</th>
                <th className="border border-[#1a7fa6] px-3 py-2 text-left font-medium">Comisión</th>
                <th className="border border-[#1a7fa6] px-3 py-2 text-left font-medium">Subcomisión</th>
                <th className="border border-[#1a7fa6] px-3 py-2 text-left font-medium">Turno</th>
                <th className="border border-[#1a7fa6] px-3 py-2 text-left font-medium">Cátedra</th>
                <th className="border border-[#1a7fa6] px-3 py-2 text-left font-medium">Ubicación</th>
                <th className="border border-[#1a7fa6] px-3 py-2 text-left font-medium">Estado</th>
                <th className="border border-[#1a7fa6] px-3 py-2 text-left font-medium">Cert. eval. parcial</th>
                <th className="border border-[#1a7fa6] px-3 py-2 text-left font-medium">Comprobantes</th>
              </tr>
            </thead>
            <tbody>
              {inscripciones.map((inscripcion, index) => (
                <tr key={index} className="bg-white hover:bg-gray-50">
                  <td className="border border-gray-200 px-3 py-2">{inscripcion.fechaInscripcion}</td>
                  <td className="border border-gray-200 px-3 py-2">{inscripcion.año}</td>
                  <td className="border border-gray-200 px-3 py-2">{inscripcion.periodoLectivo}</td>
                  <td className="border border-gray-200 px-3 py-2">
                    <a href="#" className="text-[#2a9fd6] hover:underline">{inscripcion.propuesta}</a>
                  </td>
                  <td className="border border-gray-200 px-3 py-2">{inscripcion.actividad} ({inscripcion.codigo})</td>
                  <td className="border border-gray-200 px-3 py-2">{inscripcion.comision}</td>
                  <td className="border border-gray-200 px-3 py-2">{inscripcion.subcomision}</td>
                  <td className="border border-gray-200 px-3 py-2">{inscripcion.turno}</td>
                  <td className="border border-gray-200 px-3 py-2">{inscripcion.catedra}</td>
                  <td className="border border-gray-200 px-3 py-2">{inscripcion.ubicacion}</td>
                  <td className="border border-gray-200 px-3 py-2">{inscripcion.estado}</td>
                  <td className="border border-gray-200 px-3 py-2 text-center">
                    <FileText className="w-4 h-4 text-red-600 mx-auto" />
                  </td>
                  <td className="border border-gray-200 px-3 py-2">
                    <button className="px-3 py-1 border border-gray-300 rounded text-xs hover:bg-gray-50">
                      Generar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Exámenes Section */}
      <div>
        <h2 className="text-sm font-normal mb-2">
          Exámenes - <a href="#" className="text-[#2a9fd6] hover:underline">Turnos de exámenes vigentes</a>
        </h2>
        
        <label className="flex items-center gap-2 text-sm mb-4">
          <input type="checkbox" className="accent-[#2a9fd6]" />
          <span>Inscripciones históricas</span>
        </label>

        <p className="text-sm text-gray-600">No hay información sobre exámenes</p>
      </div>
    </div>
  )
}
