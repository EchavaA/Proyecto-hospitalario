export const API_URL = 'http://localhost:8000';

export async function uploadFile(file: File) {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${API_URL}/ingest/upload`, {
    method: 'POST',
    body: formData,
  });
  return res.json();
}

export async function useExampleData() {
  const res = await fetch(`${API_URL}/ingest/example`, {
    method: 'POST'});
  return res.json();
}

export async function mapColumns(mapping: Record<string, string>) {
  const res = await fetch(`${API_URL}/ingest/map-columns`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(mapping),
  });
  return res.json();
}

export async function getSummary() {
  const res = await fetch(`${API_URL}/validate/summary`);
  return res.json();
}

export async function getErrorCallout() {
  const res = await fetch(`${API_URL}/validate/error-callout`);
  return res.json();
}

export async function predict() {
  const res = await fetch(`${API_URL}/predict`, {
    method: 'POST',
  });
  return res.json();
}

export async function getKPI() {
  const res = await fetch(`${API_URL}/dashboard/kpi`);
  return res.json();
}

export async function getTimeseries() {
  const res = await fetch(`${API_URL}/dashboard/timeseries`);
  return res.json();
}

export async function getHeatmap() {
  const res = await fetch(`${API_URL}/dashboard/heatmap`);
  return res.json();
}

export async function whatIf(params: Record<string, any>) {
  const res = await fetch(`${API_URL}/dashboard/what-if`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(params),
  });
  return res.json();
}
