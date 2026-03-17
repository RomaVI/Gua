"use client"

import { FileSpreadsheet, FileText } from "lucide-react"

interface Materia {
  codigo: string
  nombre: string
  tipo: "Promoción" | "Examen"
  nota: number
  notaTexto: string
  estado: "Promocionado" | "Aprobado"
  fecha: string
}

const materias: Materia[] = [
  {
    codigo: "03-00048",
    nombre: "ALGORITMOS Y ESTRUCTURAS DE DATOS I",
    tipo: "Promoción",
    nota: 9,
    notaTexto: "Nueve",
    estado: "Promocionado",
    fecha: "22/11/2024"
  },
  {
    codigo: "03-00032",
    nombre: "ANALISIS MATEMATICO I",
    tipo: "Examen",
    nota: 4,
    notaTexto: "Cuatro",
    estado: "Aprobado",
    fecha: "03/12/2021"
  },
  {
    codigo: "03-00056",
    nombre: "ANALISIS MATEMATICO II",
    tipo: "Promoción",
    nota: 7,
    notaTexto: "Siete",
    estado: "Promocionado",
    fecha: "21/06/2023"
  },
  {
    codigo: "03-00001",
    nombre: "CURSO DE NIVELACION",
    tipo: "Examen",
    nota: 0,
    notaTexto: "Aprobado",
    estado: "Aprobado",
    fecha: "07/07/2021"
  },
  {
    codigo: "03-00033",
    nombre: "INTRODUCCION A LOS ALGORITMOS",
    tipo: "Examen",
    nota: 9,
    notaTexto: "Nueve",
    estado: "Aprobado",
    fecha: "29/07/2021"
  },
  {
    codigo: "03-00031",
    nombre: "MATEMATICA DISCRETA I",
    tipo: "Examen",
    nota: 5,
    notaTexto: "Cinco",
    estado: "Aprobado",
    fecha: "03/07/2023"
  }
]

export function HistoriaAcademica() {
  return (
    <div className="flex gap-6 p-6">
      {/* Sidebar Filters */}
      <aside className="w-64 flex-shrink-0">
        <div className="bg-white border border-gray-200 rounded p-4">
          <h3 className="font-semibold text-gray-700 mb-3">Filtre por:</h3>
          
          <div className="mb-4">
            <a href="#" className="text-[#2a9fd6] hover:underline text-sm">Todos</a>
            <span className="text-gray-400 mx-1">/</span>
            <a href="#" className="text-[#c9302c] hover:underline text-sm">Ninguno</a>
          </div>

          {/* Cursadas */}
          <div className="mb-4">
            <h4 className="text-[#2a9fd6] text-sm font-medium mb-2">Cursadas</h4>
            <div className="space-y-1">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" defaultChecked className="accent-[#2a9fd6]" />
                <span>Promocionada</span>
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="accent-[#2a9fd6]" />
                <span>Aprobada</span>
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-400">
                <input type="checkbox" className="accent-[#2a9fd6]" disabled />
                <span className="italic">Desaprobada</span>
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-400">
                <input type="checkbox" className="accent-[#2a9fd6]" disabled />
                <span className="italic">Ausente / Libre</span>
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="accent-[#2a9fd6]" />
                <span>En curso</span>
              </label>
            </div>
          </div>

          {/* Exámenes */}
          <div className="mb-4">
            <h4 className="text-[#2a9fd6] text-sm font-medium mb-2">Exámenes</h4>
            <div className="space-y-1">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" defaultChecked className="accent-[#2a9fd6]" />
                <span>Aprobado</span>
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-400">
                <input type="checkbox" className="accent-[#2a9fd6]" disabled />
                <span className="italic">Desaprobado</span>
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-400">
                <input type="checkbox" className="accent-[#2a9fd6]" disabled />
                <span className="italic">Ausente</span>
              </label>
            </div>
          </div>

          {/* Reconocimientos */}
          <div>
            <h4 className="text-[#2a9fd6] text-sm font-medium mb-2">Reconocimientos</h4>
            <div className="space-y-1">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" defaultChecked className="accent-[#2a9fd6]" />
                <span>Equivalencias aprobadas</span>
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-400">
                <input type="checkbox" className="accent-[#2a9fd6]" disabled />
                <span className="italic">Equivalencias desaprobadas</span>
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" defaultChecked className="accent-[#2a9fd6]" />
                <span>Aprobaciones por resolución</span>
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="accent-[#2a9fd6]" />
                <span>Créditos</span>
              </label>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl text-[#2a9fd6] font-normal">Historia académica</h1>
          <div className="flex gap-2">
            <button className="p-2 border border-gray-300 rounded hover:bg-gray-50">
              <FileSpreadsheet className="w-5 h-5 text-green-600" />
            </button>
            <button className="p-2 border border-gray-300 rounded hover:bg-gray-50">
              <FileText className="w-5 h-5 text-red-600" />
            </button>
          </div>
        </div>

        {/* View toggle and search */}
        <div className="flex items-center gap-4 mb-4">
          <span className="text-sm text-gray-600">Ver por</span>
          <div className="flex border border-gray-300 rounded overflow-hidden">
            <button className="px-3 py-1.5 text-sm bg-white hover:bg-gray-50 border-r border-gray-300">
              Año
            </button>
            <button className="px-3 py-1.5 text-sm bg-gray-100">
              Actividad/Reconocimiento
            </button>
          </div>
          <input
            type="text"
            placeholder="Ingrese texto a buscar..."
            className="px-3 py-1.5 border border-gray-300 rounded text-sm w-64"
          />
        </div>

        {/* Materias list */}
        <div className="space-y-4">
          {materias.map((materia, index) => (
            <div key={index}>
              <div className="bg-[#2a9fd6] text-white px-4 py-2 font-semibold text-sm uppercase">
                {materia.nombre} ({materia.codigo})
              </div>
              <div className="bg-white border border-t-0 border-gray-200 px-4 py-2 text-sm">
                {materia.tipo} - {materia.nota === 0 ? "A" : materia.nota} ({materia.notaTexto}) {materia.estado} {materia.fecha} - 
                <a href="#" className="text-[#c9302c] hover:underline ml-1">Detalle</a>
              </div>
            </div>
          ))}
        </div>

        {/* Certificados */}
        <div className="mt-8 space-y-4">
          <div>
            <h3 className="text-lg text-gray-800 mb-2">
              <span className="font-semibold">Certificado:</span> Analista en Computación
            </h3>
            <ul className="list-disc list-inside text-sm text-gray-700 ml-4">
              <li><span className="font-medium">Promedio con aplazos:</span> 3.91</li>
              <li><span className="font-medium">Promedio sin aplazos:</span> 6.80</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg text-gray-800 mb-2">
              <span className="font-semibold">Certificado:</span> Licenciado en Ciencias de la Computación
            </h3>
            <ul className="list-disc list-inside text-sm text-gray-700 ml-4">
              <li><span className="font-medium">Promedio con aplazos:</span> 3.91</li>
              <li><span className="font-medium">Promedio sin aplazos:</span> 6.80</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}
