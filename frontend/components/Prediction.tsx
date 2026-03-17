import React, { useState } from 'react';
import { predict } from '../utils/api';

export default function Prediction() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handlePredict = async () => {
    setLoading(true);
    const res = await predict();
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-2">Predicción de Demanda</h2>
      <button className="bg-blue-600 text-white px-4 py-2 rounded flex items-center" onClick={handlePredict} disabled={loading}>
        <span className="mr-2">Ejecutar modelos de Machine Learning</span>
        {loading && <span className="animate-spin">🔄</span>}
      </button>
      <div className="mt-4">
        {result && (
          <div>
            <p className="text-gray-700">Resultados:</p>
            <pre className="bg-gray-100 p-2 rounded text-xs">{JSON.stringify(result, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
