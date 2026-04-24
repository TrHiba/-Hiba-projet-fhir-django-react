import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import SearchPage from './pages/SearchPage'
import PatientPage from './pages/PatientPage'
import CreatePatientPage from './pages/CreatePatientPage'
import AddObservationPage from './pages/AddObservationPage'
import AddAllergyPage from './pages/AddAllergyPage'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/patient/:id" element={<PatientPage />} />
        <Route path="/create-patient" element={<CreatePatientPage />} />
        <Route path="/add-observation" element={<AddObservationPage />} />
        <Route path="/add-allergy" element={<AddAllergyPage />} />
      </Routes>
    </Layout>
  )
}
