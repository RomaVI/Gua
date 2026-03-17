"use client"

import { FileText, FileSpreadsheet } from "lucide-react"

interface Materia {
  actividad: string
  tipo: string
  ano?: number
  periodo?: string
  nota?: string
  origen?: string
  creditos: number
}

interface Modulo {
  titulo: string
  codigo: string
  materiaGenerica?: string
  materias: Materia[]
}

const planBasico: Modulo[] = [
  {
    titulo: "ANALISTA EN COMPUTACION/2002",
    codigo: "03-00017",
    materias: [
      { actividad: "CURSO DE NIVELACION (03-00001)", tipo: "Materia", nota: "A (Aprobado)", origen: "Examen", creditos: 0 },
      { actividad: "MATEMATICA DISCRETA I (03-00031)", tipo: "Materia", ano: 1, periodo: "1° cuatrimestre", nota: "5 (Aprobado)", origen: "Examen", creditos: 0 },
      { actividad: "ANALISIS MATEMATICO I (03-00032)", tipo: "Materia", ano: 1, periodo: "1° cuatrimestre", nota: "4 (Aprobado)", origen: "Examen", creditos: 0 },
      { actividad: "INTRODUCCION A LOS ALGORITMOS (03-00033)", tipo: "Materia", ano: 1, periodo: "1° cuatrimestre", nota: "9 (Aprobado)", origen: "Examen", creditos: 0 },
      { actividad: "ALGORITMOS Y ESTRUCTURAS DE DATOS I (03-00048)", tipo: "Materia", ano: 1, periodo: "2° cuatrimestre", nota: "9 (Promocionado)", origen: "Promoción", creditos: 0 },
      { actividad: "ALGEBRA (03-00055)", tipo: "Materia", ano: 1, periodo: "2° cuatrimestre",  nota: "5 (Aprobado)", origen: "Examen", creditos: 0},
      { actividad: "ANALISIS MATEMATICO II (03-00056)", tipo: "Materia", ano: 1, periodo: "2° cuatrimestre", nota: "7 (Promocionado)", origen: "Promoción", creditos: 0 },
      { actividad: "ALGORITMOS Y ESTRUCTURAS DE DATOS II (03-00145)", tipo: "Materia", ano: 2, periodo: "1° cuatrimestre", nota: " 7 (Aprobado)", origen: "Examen", creditos: 0 },
      { actividad: "ORGANIZACION DEL COMPUTADOR (03-00147)", tipo: "Materia", ano: 2, periodo: "1° cuatrimestre", nota: "6 (Aprobado)", origen: "Examen", creditos: 0  },
      { actividad: "PROBABILIDAD Y ESTADISTICA (03-00151)", tipo: "Materia", ano: 2, periodo: "2° cuatrimestre", nota: "5 (Aprobado)", origen: "Promocion", creditos: 0  },
      { actividad: "SISTEMAS OPERATIVOS (03-00230)", tipo: "Materia", ano: 2, periodo: "2° cuatrimestre", creditos: 0 },
      { actividad: "ANALISIS NUMERICO (03-00240)", tipo: "Materia", ano: 2, periodo: "1° cuatrimestre", creditos: 0 },
      { actividad: "PARADIGMAS DE PROGRAMACION (03-00248)", tipo: "Materia", ano: 3, periodo: "1° cuatrimestre", creditos: 0 },
      { actividad: "MATEMATICA DISCRETA II (03-00143)", tipo: "Materia", ano: 3, periodo: "1° cuatrimestre", origen: "En Curso", creditos: 0 },
      { actividad: "REDES Y SISTEMAS DISTRIBUIDOS (03-00639)", tipo: "Materia", ano: 3, periodo: "1° cuatrimestre", origen: "En Curso", creditos: 0  },
      { actividad: "BASES DE DATOS (03-00465)", tipo: "Materia", ano: 3, periodo: "2° cuatrimestre", creditos: 0 },
      { actividad: "ARQUITECTURA DE COMPUTADORAS (03-00469)", tipo: "Materia", ano: 3, periodo: "2° cuatrimestre", creditos: 0 },
      { actividad: "INGENIERIA DEL SOFTWARE I (03-00640)", tipo: "Materia", ano: 3, periodo: "2° cuatrimestre", creditos: 0 },
      { actividad: "INTRODUCCIÓN A LA LÓGICA Y LA COMPUTACIÓN (03-00220)", tipo: "Materia", ano: 2, periodo: "2° cuatrimestre", creditos: 0 },
    ]
  }
]

const planPermanente: Modulo[] = [
  {
    titulo: "PERMANENTE CS. DE LA COMPUTACION/2002",
    codigo: "03-00018",
    materiaGenerica: "OPTATIVAS (03-00822)",
    materias: [
      { actividad: "FISICA (03-00148)", tipo: "Materia", ano: 4, periodo: "2° cuatrimestre", creditos: 0 },
      { actividad: "LENGUAJES FORMALES Y COMPUTABILIDAD (03-00642)", tipo: "Materia", ano: 4, periodo: "1° cuatrimestre", creditos: 0 },
      { actividad: "MODELOS Y SIMULACION (03-00643)", tipo: "Materia", ano: 4, periodo: "1° cuatrimestre", creditos: 0 },
      { actividad: "INGENIERIA DEL SOFTWARE II (03-00644)", tipo: "Materia", ano: 5, periodo: "1° cuatrimestre", creditos: 0 },
      { actividad: "LOGICA (03-00645)", tipo: "Materia", ano: 4, periodo: "2° cuatrimestre", creditos: 0 },
      { actividad: "LENGUAJES Y COMPILADORES (03-00646)", tipo: "Materia", ano: 5, periodo: "1° cuatrimestre", creditos: 0 },
      { actividad: "TRABAJO ESPECIAL (03-00821)", tipo: "Materia", ano: 5, periodo: "2° cuatrimestre", creditos: 0 },
    ]
  }
]

const idiomaIngles: Modulo = {
  titulo: "(03-00019) IDIOMA INGLÉS",
  codigo: "03-00019",
  materias: [
    { actividad: "examen de suficiencia de idioma inglés (03-00999)", tipo: "Materia", ano: 5, periodo: "2° cuatrimestre", creditos: 0 },
  ]
}

function MateriaTable({ materias }: { materias: Materia[] }) {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-gray-50 text-left text-sm text-gray-700">
          <th className="px-3 py-2 border border-gray-200 font-normal">Actividad</th>
          <th className="px-3 py-2 border border-gray-200 font-normal w-20">Tipo</th>
          <th className="px-3 py-2 border border-gray-200 font-normal w-12">Año</th>
          <th className="px-3 py-2 border border-gray-200 font-normal w-28">Periodo</th>
          <th className="px-3 py-2 border border-gray-200 font-normal w-28">Nota</th>
          <th className="px-3 py-2 border border-gray-200 font-normal w-24">Origen</th>
          <th className="px-3 py-2 border border-gray-200 font-normal w-16">Créditos</th>
        </tr>
      </thead>
      <tbody>
        {materias.map((materia, index) => (
          <tr key={index} className="text-sm">
            <td className="px-3 py-2 border border-gray-200 text-gray-800">{materia.actividad}</td>
            <td className="px-3 py-2 border border-gray-200 text-gray-600">{materia.tipo}</td>
            <td className="px-3 py-2 border border-gray-200 text-gray-600">{materia.ano || ""}</td>
            <td className="px-3 py-2 border border-gray-200 text-gray-600">{materia.periodo || ""}</td>
            <td className="px-3 py-2 border border-gray-200 text-gray-600">{materia.nota || ""}</td>
            <td className="px-3 py-2 border border-gray-200 text-gray-600">{materia.origen || ""}</td>
            <td className="px-3 py-2 border border-gray-200 text-gray-600">{materia.creditos.toFixed(2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function PlanDeEstudio() {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <h1 className="text-2xl font-normal text-[#2a9fd6]">Plan de estudio</h1>
        <div className="flex gap-2">
          <button className="p-2 border border-gray-300 rounded hover:bg-gray-50">
            <FileText className="w-5 h-5 text-[#d9534f]" />
          </button>
          <button className="p-2 border border-gray-300 rounded hover:bg-gray-50">
            <FileSpreadsheet className="w-5 h-5 text-[#5cb85c]" />
          </button>
        </div>
      </div>

      {/* Plan Info */}
      <div className="flex items-center justify-between mb-4 text-sm">
        <div>
          <span className="font-semibold">Propuesta:</span>{" "}
          <span className="text-gray-700">(638) Licenciatura en Ciencias de la Computación</span>
        </div>
        <div className="flex gap-8">
          <div>
            <span className="font-semibold">Plan:</span>{" "}
            <span className="text-gray-700">(2002) 2002</span>
          </div>
          <div>
            <span className="font-semibold">Versión:</span>{" "}
            <span className="text-gray-700">15</span>
          </div>
        </div>
      </div>

      {/* Módulo: Plan basico */}
      <div className="mb-6">
        <div className="bg-[#5bc0de] text-white px-4 py-2 text-sm font-medium">
          Módulo: Plan basico (03-0)
        </div>

        {/* Submódulo: ANALISTA EN COMPUTACION */}
        {planBasico.map((modulo, index) => (
          <div key={index} className="border border-gray-200 border-t-0">
            <div className="bg-[#5bc0de]/80 text-white px-6 py-2 text-sm">
              Módulo: {modulo.titulo} ({modulo.codigo})
            </div>
            <div className="p-0">
              <MateriaTable materias={modulo.materias} />
            </div>
          </div>
        ))}
      </div>

      {/* Módulo: PERMANENTE CS. DE LA COMPUTACION */}
      {planPermanente.map((modulo, index) => (
        <div key={index} className="mb-6">
          <div className="bg-[#5bc0de] text-white px-4 py-2 text-sm font-medium">
            Módulo: {modulo.titulo} ({modulo.codigo})
          </div>
          
          {modulo.materiaGenerica && (
            <div className="bg-[#5bc0de]/70 text-white px-6 py-2 text-sm">
              Materia Genérica: {modulo.materiaGenerica}
            </div>
          )}
          
          <div className="border border-gray-200 border-t-0">
            <MateriaTable materias={modulo.materias} />
          </div>
        </div>
      ))}

      {/* Módulo: IDIOMA INGLÉS */}
      <div className="mb-6">
        <div className="bg-[#5bc0de] text-white px-4 py-2 text-sm font-medium">
          Módulo: {idiomaIngles.titulo}
        </div>
        <div className="border border-gray-200 border-t-0">
          <MateriaTable materias={idiomaIngles.materias} />
        </div>
      </div>
    </div>
  )
}
