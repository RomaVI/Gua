export function InscripcionExamenes() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-normal text-[#2a9fd6] mb-6">Inscripción a exámenes</h1>
      
      <div className="flex gap-6">
        {/* Left panel - activities list */}
        <div className="w-[280px]">
          <div className="bg-[#fcf8e3] border border-[#faebcc] rounded p-4 text-center">
            <p className="text-[#8a6d3b] text-sm">No hay actividades disponibles para inscribirse</p>
          </div>
        </div>
        
        {/* Right panel - inscription details */}
        <div className="flex-1 border-l border-gray-200 pl-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Comenzar inscripción</h2>
          <p className="text-gray-600 text-sm">
            <span className="text-[#2a9fd6]">←</span> Seleccioná una actividad del listado para ver aquí las mesas a las que te podés inscribir
          </p>
        </div>
      </div>
    </div>
  )
}
