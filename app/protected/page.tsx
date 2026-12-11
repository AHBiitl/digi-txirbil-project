import { ProtectedModulePage } from "@/components/protected-module-page";

export default function ProtectedPage() {
  return (
    <ProtectedModulePage
      title="Panel de control"
      code="00"
      description="Vista general de producción, disponibilidad, calidad y entregas de la planta."
    />
  );
}
