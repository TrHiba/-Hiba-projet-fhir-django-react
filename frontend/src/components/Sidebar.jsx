import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-800 text-white h-screen p-4">
      <h2 className="text-2xl font-bold mb-6">FHIR Dashboard</h2>
      <nav>
        <ul>
          <li className="mb-4">
            <Link to="/search" className="hover:text-gray-300">Search Patient</Link>
          </li>
          <li className="mb-4">
            <Link to="/create-patient" className="hover:text-gray-300">Create Patient</Link>
          </li>
          <li className="mb-4">
            <Link to="/add-observation" className="hover:text-gray-300">Add Observation</Link>
          </li>
          <li className="mb-4">
            <Link to="/add-allergy" className="hover:text-gray-300">Add Allergy</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
