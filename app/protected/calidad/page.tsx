import { ProtectedModulePage } from "@/components/protected-module-page";

export default function CalidadPage() {
  return (
    <ProtectedModulePage
      title="Calidad"
      code="03"
      description="Consulta de inspecciones, resultados dimensionales y no conformidades."
    />
  );
}
