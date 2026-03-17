import React from 'react';
import Tabs from '../components/Tabs';

export default function Home() {
  return (
    <main className="bg-gray-50 min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-6 text-blue-900">Hospital Demand Forecast V3</h1>
      <Tabs />
    </main>
  );
}
