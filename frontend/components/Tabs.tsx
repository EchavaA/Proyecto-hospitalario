import React, { useState } from 'react';
import Upload from './Upload';
import DataQuality from './DataQuality';
import Prediction from './Prediction';
import Dashboard from './Dashboard';
import ResourceManagement from './ResourceManagement';

const tabList = [
  'Carga y Limpieza',
  'Análisis Descriptivo',
  'Predicción de Demanda',
  'Gestión de Recursos',
];

export default function Tabs() {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="flex border-b mb-4">
        {tabList.map((tab, idx) => (
          <button
            key={tab}
            className={`px-4 py-2 font-semibold ${active === idx ? 'border-b-2 border-blue-600 text-blue-900' : 'text-gray-500'}`}
            onClick={() => setActive(idx)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div>
        {active === 0 && <Upload />}
        {active === 1 && <DataQuality />}
        {active === 2 && <Prediction />}
        {active === 3 && <ResourceManagement />}
      </div>
    </div>
  );
}
