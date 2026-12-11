import { ProtectedModulePage } from "@/components/protected-module-page";

export default function PlantaPage() {
  return (
    <ProtectedModulePage
      title="Partes e incidencias"
      code="02"
      description="Registro de producción por máquina y turno, paradas e incidencias de planta."
    />
  );
}
