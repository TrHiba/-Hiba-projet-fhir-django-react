import { useState, useEffect } from 'react'
import { getClinicalSummary } from '../services/fhirApi'

export function usePatientSummary(patientId) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!patientId) return
    setLoading(true)
    setError(null)
    getClinicalSummary(patientId)
      .then(setData)
      .catch((e) => setError(e?.response?.data?.error || e.message))
      .finally(() => setLoading(false))
  }, [patientId])

  return { data, loading, error }
}
