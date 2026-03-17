import React from 'react';
import ScientificVisualization from './ScientificVisualization';

export default function Dashboard() {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-2">Dashboard Interactivo</h2>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-blue-100 p-2 rounded">Ocupación Proyectada: <span className="font-bold">85%</span></div>
        <div className="bg-red-100 p-2 rounded">Alertas de Saturación: <span className="font-bold">2</span></div>
        <div className="bg-green-100 p-2 rounded">Estancia Media (LoS): <span className="font-bold">4.2 días</span></div>
        <div className="bg-yellow-100 p-2 rounded">Riesgo de Reingreso: <span className="font-bold">12%</span></div>
      </div>
      <ScientificVisualization />
    </div>
  );
}
