import { teamToday, addDays, getMondayOf } from '../../../lib/dates.js'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export async function onRequestOptions() {
  return new Response(null, { headers: CORS })
}

export async function onRequestGet({ env }) {
  const monday = getMondayOf(teamToday())
  const friday = addDays(monday, 4)
  const { results } = await env.DB.prepare(
    'SELECT * FROM scores WHERE date >= ? AND date <= ? ORDER BY name, date'
  ).bind(monday, friday).all()
  return new Response(JSON.stringify(results), {
    headers: { 'Content-Type': 'application/json', ...CORS }
  })
}
