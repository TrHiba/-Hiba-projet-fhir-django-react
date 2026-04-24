import axios from 'axios'

const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

const api = axios.create({ baseURL: BASE, timeout: 20000 })

// ── Patients ─────────────────────────────────────────────
export const searchPatients = (params) =>
  api.get('/patients/search/', { params }).then((r) => r.data)

export const getPatient = (id) =>
  api.get(`/patients/${id}/`).then((r) => r.data)

// ── Clinical ─────────────────────────────────────────────
export const getObservations = (id, page = 1, count = 20) =>
  api.get(`/patients/${id}/observations/`, { params: { page, count } }).then((r) => r.data)

export const getConditions = (id) =>
  api.get(`/patients/${id}/conditions/`).then((r) => r.data)

export const getAllergies = (id) =>
  api.get(`/patients/${id}/allergies/`).then((r) => r.data)

export const getEncounters = (id, page = 1, count = 10) =>
  api.get(`/patients/${id}/encounters/`, { params: { page, count } }).then((r) => r.data)

export const getClinicalSummary = (id) =>
  api.get(`/patients/${id}/summary/`).then((r) => r.data)

export const createPatient = (resource) =>
  api.post('/patients/', resource).then((r) => r.data)

export const createObservation = (resource) =>
  api.post('/observations/', resource).then((r) => r.data)

export const createAllergyIntolerance = (resource) =>
  api.post('/allergy-intolerances/', resource).then((r) => r.data)
