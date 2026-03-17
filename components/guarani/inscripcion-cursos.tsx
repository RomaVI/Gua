export function InscripcionCursos() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-normal text-[#2a9fd6] mb-6">Inscripción a Cursos</h1>
      
      <div className="flex gap-8">
        {/* Left panel - course list */}
        <div className="w-[220px]">
          <select className="w-full px-3 py-1.5 border border-gray-300 rounded text-sm text-gray-700 mb-4 bg-white">
            <option>01- Campus Norte</option>
          </select>
          
          <div className="bg-[#fcf8e3] border border-[#faebcc] rounded py-3 px-4 text-center">
            <p className="text-[#8a6d3b] text-sm">No hay cursos disponibles.</p>
          </div>
        </div>
        
        {/* Right panel - inscription details */}
        <div className="flex-1 border-l border-gray-300 pl-8">
          <h2 className="text-base font-bold text-gray-800 mb-1">Comenzar Inscripción</h2>
          <p className="text-gray-600 text-sm mb-3">
            <span className="text-[#2a9fd6] mr-1">&#8592;</span> 
            Seleccioná un curso del listado para ver aquí las comisiones a las que te podés inscribir.
          </p>
          <hr className="border-gray-200" />
        </div>
      </div>
    </div>
  )
}
