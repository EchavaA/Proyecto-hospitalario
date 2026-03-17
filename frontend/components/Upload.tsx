import React, { useState } from 'react';
import { uploadFile, useExampleData, mapColumns } from '../utils/api';

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState('');
  const [mapping, setMapping] = useState<Record<string, string>>({});

  const handleUpload = async () => {
    if (!file) return;
    const res = await uploadFile(file);
    setUploadStatus(`Archivo subido: ${res.filename} (${res.rows} filas)`);
  };

  const handleExample = async () => {
    const res = await useExampleData();
    setUploadStatus(`Datos de ejemplo cargados (${res.rows} filas)`);
  };

  const handleMap = async () => {
    const res = await mapColumns(mapping);
    setUploadStatus(`Columnas mapeadas: ${JSON.stringify(res.mapping)}`);
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-2">Carga de Datos</h2>
      <input type="file" accept=".csv,.xlsx" className="mb-2" onChange={e => setFile(e.target.files?.[0] || null)} />
      <button className="bg-blue-600 text-white px-4 py-2 rounded mr-2" onClick={handleUpload}>Subir</button>
      <button className="bg-green-600 text-white px-4 py-2 rounded" onClick={handleExample}>Usar datos de ejemplo</button>
      <div className="mt-4">
        {/* Formulario dinámico para mapeo de columnas */}
        <p className="text-gray-700">Mapeo de columnas:</p>
        <input className="border p-1 mr-2" placeholder="Patient_ID" onChange={e => setMapping({ ...mapping, Patient_ID: e.target.value })} />
        <button className="bg-gray-300 px-2 py-1 rounded" onClick={handleMap}>Mapear</button>
      </div>
      <div className="mt-4 text-blue-700">{uploadStatus}</div>
    </div>
  );
}
