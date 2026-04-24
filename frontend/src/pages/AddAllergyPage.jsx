import React, { useState } from 'react';
import { createAllergyIntolerance } from '../services/fhirApi';

const AddAllergyPage = () => {
  const [formData, setFormData] = useState({
    patientId: '',
    code: '',
    criticality: 'low'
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

    const allergyResource = {
      resourceType: 'AllergyIntolerance',
      patient: {
        reference: `Patient/${formData.patientId}`
      },
      code: {
        coding: [{
          system: 'http://snomed.info/sct',
          code: formData.code,
          display: formData.code // Or a more descriptive name
        }]
      },
      criticality: formData.criticality
    };

    try {
      const result = await createAllergyIntolerance(allergyResource);
      setSuccess(`Allergy/Intolerance created successfully with ID: ${result.id}`);
      setFormData({
        patientId: '',
        code: '',
        criticality: 'low'
      });
    } catch (err) {
      setError('Error creating allergy/intolerance.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Add Allergy/Intolerance</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block">Patient ID *</label>
          <input type="text" name="patientId" value={formData.patientId} onChange={handleChange} required className="w-full p-2 border rounded"/>
        </div>
        <div>
          <label className="block">Allergy Code (e.g., SNOMED CT) *</label>
          <input type="text" name="code" value={formData.code} onChange={handleChange} required className="w-full p-2 border rounded"/>
        </div>
        <div>
          <label className="block">Criticality *</label>
          <select name="criticality" value={formData.criticality} onChange={handleChange} required className="w-full p-2 border rounded">
            <option value="low">Low</option>
            <option value="high">High</option>
            <option value="unable-to-assess">Unable to Assess</option>
          </select>
        </div>
        <button type="submit" disabled={loading} className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400">
          {loading ? 'Adding...' : 'Add Allergy'}
        </button>
        {error && <p className="text-red-500">{error}</p>}
        {success && <p className="text-green-500">{success}</p>}
      </form>
    </div>
  );
};

export default AddAllergyPage;
