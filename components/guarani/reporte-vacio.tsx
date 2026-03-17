"use client"

interface ReporteVacioProps {
  title: string
  message: string
}

export function ReporteVacio({ title, message }: ReporteVacioProps) {
  return (
    <div className="p-6">
      <h1 className="text-2xl text-[#2a9fd6] font-normal mb-6">{title}</h1>
      <div className="bg-[#fcf8e3] border border-[#faebcc] rounded px-4 py-3">
        <p className="text-[#8a6d3b] text-center">{message}</p>
      </div>
    </div>
  )
}
