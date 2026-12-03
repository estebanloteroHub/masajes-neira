/** Módulos previstos del panel de administración (ver docs/arquitectura.md, fase 3). */
export type AdminModule = {
  id: string;
  label: string;
  description: string;
};

export const adminModules: AdminModule[] = [
  { id: "citas", label: "Citas", description: "Agenda por cabina y profesional, confirmaciones y recordatorios." },
  { id: "clientes", label: "Clientes", description: "Fichas, historial de tratamientos, bonos y consentimientos." },
  { id: "tienda", label: "Tienda", description: "Productos, pedidos online, envíos y devoluciones." },
  { id: "inventario", label: "Inventario", description: "Stock de cabina y de venta, mermas, proveedores y alertas." },
  { id: "contabilidad", label: "Contabilidad", description: "Ingresos, gastos, cierres de caja y exportación." },
  { id: "turnos", label: "Turnos", description: "Cuadrante del equipo, vacaciones y horas trabajadas." },
];
