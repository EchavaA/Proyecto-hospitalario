import React, { useState } from 'react';
import { whatIf } from '../utils/api';

export default function ResourceManagement() {
  const [reduceLos, setReduceLos] = useState(10);
  const [result, setResult] = useState<any>(null);

  const handleSimulate = async () => {
    const res = await whatIf({ reduce_los_pct: reduceLos });
    setResult(res);
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-2">Gestión de Recursos</h2>
      <div className="mb-4">
        <label className="block mb-2">¿Qué pasa si reducimos el tiempo de alta un {reduceLos}%?</label>
        <input type="range" min="0" max="20" value={reduceLos} onChange={e => setReduceLos(Number(e.target.value))} className="w-full" />
      </div>
      <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={handleSimulate}>Recalcular KPIs</button>
      <div className="mt-4">
        {result && (
          <div>
            <p className="text-gray-700">KPIs recalculados:</p>
            <pre className="bg-gray-100 p-2 rounded text-xs">{JSON.stringify(result, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
