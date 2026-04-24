import React, { useState } from 'react';
import { createObservation } from '../services/fhirApi';

const AddObservationPage = () => {
  const [formData, setFormData] = useState({
    patientId: '',
    code: '',
    value: '',
    unit: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const observationResource = {
      resourceType: 'Observation',
      status: 'final',
      code: {
        coding: [{
          system: 'http://loinc.org',
          code: formData.code,
          display: formData.code // Or a more descriptive display name
        }]
      },
      subject: {
        reference: `Patient/${formData.patientId}`
      },
      valueQuantity: {
        value: parseFloat(formData.value),
        unit: formData.unit,
        system: 'http://unitsofmeasure.org'
      }
    };

    try {
      const result = await createObservation(observationResource);
      setSuccess(`Observation created successfully with ID: ${result.id}`);
      setFormData({
        patientId: '',
        code: '',
        value: '',
        unit: ''
      });
    } catch (err) {
      setError('Error creating observation.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Add Observation</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block">Patient ID *</label>
          <input type="text" name="patientId" value={formData.patientId} onChange={handleChange} required className="w-full p-2 border rounded"/>
        </div>
        <div>
          <label className="block">Observation Code (e.g., LOINC) *</label>
          <input type="text" name="code" value={formData.code} onChange={handleChange} required className="w-full p-2 border rounded"/>
        </div>
        <div>
          <label className="block">Value *</label>
          <input type="number" name="value" value={formData.value} onChange={handleChange} required className="w-full p-2 border rounded"/>
        </div>
        <div>
          <label className="block">Unit *</label>
          <input type="text" name="unit" value={formData.unit} onChange={handleChange} required className="w-full p-2 border rounded"/>
        </div>
        <button type="submit" disabled={loading} className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400">
          {loading ? 'Adding...' : 'Add Observation'}
        </button>
        {error && <p className="text-red-500">{error}</p>}
        {success && <p className="text-green-500">{success}</p>}
      </form>
    </div>
  );
};

export default AddObservationPage;
