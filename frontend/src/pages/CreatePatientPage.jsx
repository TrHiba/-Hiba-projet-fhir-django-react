import React, { useState, useEffect } from 'react';
import { createPatient } from '../services/fhirApi';

const CreatePatientPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    gender: 'unknown',
    birthDate: '',
    telecom: '',
    address: '',
    maritalStatus: '',
    contactName: '',
    contactRelationship: '',
    contactTelecom: '',
    generalPractitioner: ''
  });
  const [identifier, setIdentifier] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    // Generate a unique identifier when the component mounts
    setIdentifier(Date.now().toString());
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const patientResource = {
      resourceType: 'Patient',
      identifier: [{
        use: 'usual',
        system: 'urn:oid:1.2.36.146.595.217.0.1',
        value: identifier
      }],
      name: [{
        use: 'official',
        family: formData.name.split(' ').slice(1).join(' '),
        given: [formData.name.split(' ')[0]]
      }],
      gender: formData.gender,
      birthDate: formData.birthDate,
    };

    if (formData.telecom) {
      patientResource.telecom = [{
        system: 'phone',
        value: formData.telecom,
        use: 'home',
      }];
    }

    if (formData.address) {
      patientResource.address = [{
        use: 'home',
        text: formData.address,
      }];
    }

    if (formData.maritalStatus) {
      patientResource.maritalStatus = {
        coding: [{
          system: 'http://terminology.hl7.org/CodeSystem/v3-MaritalStatus',
          code: formData.maritalStatus,
        }]
      };
    }

    if (formData.contactName || formData.contactRelationship || formData.contactTelecom) {
        patientResource.contact = [{
            relationship: formData.contactRelationship ? [{
              coding: [{
                system: 'http://terminology.hl7.org/CodeSystem/v2-0131',
                code: formData.contactRelationship
              }]
            }] : undefined,
            name: formData.contactName ? {
              use: 'official',
              text: formData.contactName
            } : undefined,
            telecom: formData.contactTelecom ? [{
              system: 'phone',
              value: formData.contactTelecom
            }] : undefined
          }];
    }
    
    if (formData.generalPractitioner) {
      patientResource.generalPractitioner = [{
        reference: `Practitioner/${formData.generalPractitioner}`
      }];
    }

    try {
      const result = await createPatient(patientResource);
      setSuccess(`Patient created successfully with ID: ${result.id}`);
      setFormData({
        name: '',
        gender: 'unknown',
        birthDate: '',
        telecom: '',
        address: '',
        maritalStatus: '',
        contactName: '',
        contactRelationship: '',
        contactTelecom: '',
        generalPractitioner: ''
      });
      // Regenerate identifier for the next patient
      setIdentifier(Date.now().toString());
    } catch (err) {
      setError('Error creating patient.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Create New Patient</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block">Identifier (ID) *</label>
          <input type="text" name="identifier" value={identifier} readOnly className="w-full p-2 border rounded bg-gray-200 text-black"/>
        </div>
        <div>
          <label className="block">Name *</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full p-2 border rounded text-black"/>
        </div>
        <div>
          <label className="block">Gender *</label>
          <select name="gender" value={formData.gender} onChange={handleChange} required className="w-full p-2 border rounded text-black">
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>
        <div>
          <label className="block">Birth Date *</label>
          <input type="date" name="birthDate" value={formData.birthDate} onChange={handleChange} required className="w-full p-2 border rounded text-black"/>
        </div>
        <div>
          <label className="block">Telecom (Phone/Email)</label>
          <input type="text" name="telecom" value={formData.telecom} onChange={handleChange} className="w-full p-2 border rounded text-black"/>
        </div>
        <div>
          <label className="block">Address</label>
          <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full p-2 border rounded text-black"/>
        </div>
        <div>
          <label className="block">Marital Status</label>
          <input type="text" name="maritalStatus" value={formData.maritalStatus} onChange={handleChange} className="w-full p-2 border rounded text-black" placeholder="e.g., M (Married), S (Single)"/>
        </div>
        <h2 className="text-xl font-semibold">Emergency Contact</h2>
        <div>
          <label className="block">Contact Name</label>
          <input type="text" name="contactName" value={formData.contactName} onChange={handleChange} className="w-full p-2 border rounded text-black"/>
        </div>
        <div>
          <label className="block">Contact Relationship</label>
          <input type="text" name="contactRelationship" value={formData.contactRelationship} onChange={handleChange} className="w-full p-2 border rounded text-black" placeholder="e.g., C (Emergency Contact)"/>
        </div>
        <div>
          <label className="block">Contact Telecom</label>
          <input type="text" name="contactTelecom" value={formData.contactTelecom} onChange={handleChange} className="w-full p-2 border rounded text-black"/>
        </div>
        <div>
          <label className="block">General Practitioner (ID)</label>
          <input type="text" name="generalPractitioner" value={formData.generalPractitioner} onChange={handleChange} className="w-full p-2 border rounded text-black"/>
        </div>
        <button type="submit" disabled={loading} className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400">
          {loading ? 'Creating...' : 'Create Patient'}
        </button>
        {error && <p className="text-red-500">{error}</p>}
        {success && <p className="text-green-500">{success}</p>}
      </form>
    </div>
  );
};

export default CreatePatientPage;
