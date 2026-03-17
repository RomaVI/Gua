"use client"

import { useState } from "react"
import { GuaraniHeader } from "@/components/guarani/guarani-header"
import { GuaraniNav } from "@/components/guarani/guarani-nav"
import { HistoriaAcademica } from "@/components/guarani/historia-academica"
import { MisInscripciones } from "@/components/guarani/mis-inscripciones"
import { InscripcionesHorario } from "@/components/guarani/inscripciones-horario"
import { CronogramaEvaluaciones } from "@/components/guarani/cronograma-evaluaciones"
import { PlanDeEstudio } from "@/components/guarani/plan-de-estudio"
import { EncuestasPendientes } from "@/components/guarani/encuestas-pendientes"
import { InscripcionExamenes } from "@/components/guarani/inscripcion-examenes"
import { Bienvenido } from "@/components/guarani/bienvenido"
import { Agenda } from "@/components/guarani/agenda"
import { Tramites } from "@/components/guarani/tramites"
import { InscripcionCursos } from "@/components/guarani/inscripcion-cursos"
import { Inasistencias } from "@/components/guarani/inasistencias"
import { ReporteVacio } from "@/components/guarani/reporte-vacio"

type TabType = 
  | "inscripcion-materias" 
  | "inscripcion-examenes" 
  | "historia" 
  | "inscripciones" 
  | "horario" 
  | "agenda"
  | "cronograma" 
  | "inasistencias"
  | "plan" 
  | "titulo"
  | "titulo-educacion"
  | "tesis"
  | "readmision"
  | "encuestas" 
  | "tramites"
  | "cursos"

export default function GuaraniPage() {
  const [activeTab, setActiveTab] = useState<TabType>("inscripcion-materias")

  const handleTabChange = (tab: string) => {
    setActiveTab(tab as TabType)
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <GuaraniHeader />
      <GuaraniNav activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Content */}
      <main className="bg-white min-h-[calc(100vh-200px)]">
        {/* Inscripcion a Materias - Welcome page */}
        {activeTab === "inscripcion-materias" && <Bienvenido />}
        
        {/* Inscripcion a Examenes */}
        {activeTab === "inscripcion-examenes" && <InscripcionExamenes />}
        
        {/* Reportes dropdown items */}
        {activeTab === "historia" && <HistoriaAcademica />}
        {activeTab === "inscripciones" && <MisInscripciones />}
        {activeTab === "horario" && <InscripcionesHorario />}
        {activeTab === "agenda" && <Agenda />}
        {activeTab === "cronograma" && <CronogramaEvaluaciones />}
        {activeTab === "inasistencias" && <Inasistencias />}
        {activeTab === "titulo" && (
          <ReporteVacio
            title="Seguimiento de Solicitud de Título"
            message="No se encontró seguimiento de solicitud de título."
          />
        )}
        {activeTab === "titulo-educacion" && (
          <ReporteVacio
            title="Seguimiento de Solicitud de Título en la Secretaría de Educación"
            message="No se encontró seguimiento de solicitud de título en la Secretaría de Educación."
          />
        )}
        {activeTab === "tesis" && (
          <ReporteVacio
            title="Seguimiento de Tesis"
            message="No se encontró seguimiento de tesis."
          />
        )}
        {activeTab === "readmision" && (
          <ReporteVacio
            title="Reporte de Solicitudes de Readmisión"
            message="No se encontraron solicitudes de readmisión."
          />
        )}
        {activeTab === "plan" && <PlanDeEstudio />}
        
        {/* Encuestas */}
        {activeTab === "encuestas" && <EncuestasPendientes />}
        
        {/* Tramites */}
        {activeTab === "tramites" && <Tramites />}
        
        {/* Cursos */}
        {activeTab === "cursos" && <InscripcionCursos />}
      </main>
    </div>
  )
}
