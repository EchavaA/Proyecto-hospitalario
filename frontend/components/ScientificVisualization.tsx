import React, { useState, useEffect, useRef } from 'react';
import { getTimeseries, getHeatmap } from '../utils/api';
import Plotly from 'plotly.js-dist-min';

export default function ScientificVisualization() {
  const [timeseries, setTimeseries] = useState<any>(null);
  const [heatmap, setHeatmap] = useState<any>(null);
  const plotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getTimeseries().then(res => setTimeseries(res));
    getHeatmap().then(res => setHeatmap(res));
  }, []);

  useEffect(() => {
    if (plotRef.current && timeseries && timeseries.data) {
      Plotly.newPlot(plotRef.current, [
        {
          x: timeseries.data.map((d: any) => d.date),
          y: timeseries.data.map((d: any) => d.admissions),
          type: 'scatter',
          mode: 'lines+markers',
          name: 'Demanda histórica',
        },
        {
          x: timeseries.data.map((d: any) => d.date),
          y: timeseries.prediction?.forecast || [],
          type: 'scatter',
          mode: 'lines',
          name: 'Predicción',
          line: { dash: 'dot', color: 'red' },
        }
      ], {
        title: 'Demanda histórica',
        xaxis: { title: 'Fecha' },
        yaxis: { title: 'Admisiones' },
        height: 350
      });
    }
  }, [timeseries]);

  useEffect(() => {
    if (plotRef.current && heatmap && heatmap.heatmap) {
      Plotly.newPlot(plotRef.current, [
        {
          z: Object.values(heatmap.heatmap),
          x: Object.keys(heatmap.heatmap),
          y: Object.keys(heatmap.heatmap[Object.keys(heatmap.heatmap)[0]] || {}),
          type: 'heatmap',
          colorscale: 'Viridis',
        }
      ], {
        title: 'Mapa de calor de urgencias',
        height: 350
      });
    }
  }, [heatmap]);

  return (
    <div className="bg-white p-4 rounded shadow mt-4">
      <h2 className="text-xl font-bold mb-2">Visualización Científica</h2>
      <div ref={plotRef} />
    </div>
  );
}
