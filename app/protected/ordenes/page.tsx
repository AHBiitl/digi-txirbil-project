import { ProtectedModulePage } from "@/components/protected-module-page";

export default function OrdenesPage() {
  return (
    <ProtectedModulePage
      title="Órdenes de fabricación"
      code="01"
      description="Seguimiento de las OF, sus cantidades, fechas previstas y estado de fabricación."
    />
  );
}
