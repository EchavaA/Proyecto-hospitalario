import React, { useEffect, useState } from 'react';
import { getSummary, getErrorCallout } from '../utils/api';

export default function DataQuality() {
  const [summary, setSummary] = useState<{records: number, variables: number}>({records: 0, variables: 0});
  const [error, setError] = useState('');

  useEffect(() => {
    getSummary().then(res => setSummary(res));
    getErrorCallout().then(res => setError(res.error));
  }, []);

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-2">Calidad de Datos</h2>
      <p className="text-gray-700">Se detectaron <span className="font-bold">{summary.records} registros</span> y <span className="font-bold">{summary.variables} variables clínicas</span>.</p>
      {error && (
        <div className="mt-2 text-red-600">
          <span>Manejo elegante de errores: <span className="font-mono">{error}</span></span>
        </div>
      )}
    </div>
  );
}
