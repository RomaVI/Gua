"use client"

import { useState } from "react"

export function Bienvenido() {
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="p-6">
      <h1 className="text-2xl font-normal text-[#2a9fd6] mb-6">Bienvenido YACO NAPOLEON ROMANO</h1>
      
      <div className="flex gap-8">
        {/* Left column - Periodos lectivos */}
        <div className="flex-1">
          <h2 className="text-lg font-normal text-gray-500 mb-4">Periodos lectivos</h2>
          
          {/* Periodo 1 - Anual */}
          <div className="border-l-4 border-gray-300 pl-4 mb-6">
            <h3 className="text-gray-600 font-medium mb-2">03-Anual - FAMAF</h3>
            <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside ml-2">
              <li><span className="font-medium">Tipo:</span> <span className="text-[#2a9fd6]">anual</span></li>
              <li>
                <span className="font-medium">Fechas del periodo lectivo:</span>
                <ul className="ml-6 list-none">
                  <li><span className="font-medium">Inicio:</span> <span className="text-[#2a9fd6]">09/03/2026</span></li>
                  <li><span className="font-medium">Finalización:</span> <span className="text-[#2a9fd6]">19/06/2026</span></li>
                </ul>
              </li>
              <li>
                <span className="font-medium">Periodo de inscripción #1:</span>
                <ul className="ml-6 list-none">
                  <li><span className="font-medium">Inicio:</span> <span className="text-[#2a9fd6]">04/03/2026</span></li>
                  <li><span className="font-medium">Finalización:</span> <span className="text-[#2a9fd6]">15/03/2026</span></li>
                </ul>
              </li>
            </ul>
            <button 
              onClick={() => setShowModal(true)}
              className="mt-3 px-3 py-1.5 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-50 flex items-center gap-2"
            >
              <span className="text-xs">📅</span> Agendalol
            </button>
          </div>
          
          {/* Periodo 2 - Cuatrimestre */}
          <div className="border-l-4 border-gray-300 pl-4 mb-6">
            <h3 className="text-gray-600 font-medium mb-2">03-1° cuatrimestre - FAMAF</h3>
            <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside ml-2">
              <li><span className="font-medium">Tipo:</span> <span className="text-[#2a9fd6]">cuatrimestre</span></li>
              <li>
                <span className="font-medium">Fechas del periodo lectivo:</span>
                <ul className="ml-6 list-none">
                  <li><span className="font-medium">Inicio:</span> <span className="text-[#2a9fd6]">09/03/2026</span></li>
                  <li><span className="font-medium">Finalización:</span> <span className="text-[#2a9fd6]">19/06/2026</span></li>
                </ul>
              </li>
              <li>
                <span className="font-medium">Periodo de inscripción #1:</span>
                <ul className="ml-6 list-none">
                  <li><span className="font-medium">Inicio:</span> <span className="text-[#2a9fd6]">02/03/2026</span></li>
                  <li><span className="font-medium">Finalización:</span> <span className="text-[#2a9fd6]">15/03/2026</span></li>
                </ul>
              </li>
            </ul>
            <button 
              onClick={() => setShowModal(true)}
              className="mt-3 px-3 py-1.5 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-50 flex items-center gap-2"
            >
              <span className="text-xs">📅</span> Agendalol
            </button>
          </div>
          
          {/* Turnos de examen */}
          <h2 className="text-lg font-normal text-gray-500 mb-4 mt-8">Turnos de examen</h2>
          <div className="border-l-4 border-gray-300 pl-4">
            <h3 className="text-gray-600 font-medium mb-2">03-Adicional Febrero-Marzo FAMAF</h3>
            <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside ml-2">
              <li><span className="font-medium">Fecha de inicio:</span> <span className="text-[#2a9fd6]">02/03/2026</span></li>
              <li><span className="font-medium">Fecha de finalización:</span> <span className="text-[#2a9fd6]">31/03/2026</span></li>
            </ul>
          </div>
        </div>
        
        {/* Right column - Encuestas pendientes */}
        <div className="w-[400px]">
          <h2 className="text-lg font-normal text-gray-500 mb-4">Encuestas pendientes</h2>
          <div className="bg-[#fcf8e3] border border-[#faebcc] rounded p-4 text-center">
            <p className="text-[#8a6d3b] text-sm">No hay encuestas pendientes para completar</p>
          </div>
        </div>
      </div>
      
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-start justify-center pt-20 z-50">
          <div className="bg-white rounded shadow-lg w-[500px]">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-800">Aviso de Inscripción</h3>
              <button 
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
              >
                ×
              </button>
            </div>
            <div className="p-4">
              <p className="text-gray-600">No existen periodos de inscripción vigentes.</p>
            </div>
            <div className="flex justify-end px-4 py-3 border-t border-gray-200">
              <button 
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-[#2a9fd6] text-white text-sm rounded hover:bg-[#1a8fc6]"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
