import React, { useState } from 'react';

const AddPet = () => {
  const [formData, setFormData] = useState({
    name: '',
    breed: '',
    age: '',
    location: '',
    image: '',
  });

  const handleChange = (e) => {   
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('New Pet Added:', formData);

    // Reset form
    setFormData({
      name: '',
      breed: '',
      age: '',
      location: '',
      image: '',
    });
  };

  return (
    <div className="max-w-2xl mx-auto mt-16 mb-24 px-6 py-10 bg-indigo-100 rounded-2xl shadow-lg border border-gray-200">
      <h2 className="text-4xl font-bold text-center text-indigo-900 mb-8">Add a New Pet</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        {[
          { label: 'Pet Name', name: 'name', placeholder: 'e.g. Lucky', type: 'text' },
          { label: 'Breed / Caste', name: 'breed', placeholder: 'e.g. German Shepherd', type: 'text' },
          { label: 'Age', name: 'age', placeholder: 'e.g. 2 years', type: 'text' },
          { label: 'Location', name: 'location', placeholder: 'e.g. Dhaka', type: 'text' },
          { label: 'Image URL', name: 'image', placeholder: 'Paste image link here', type: 'url' },
        ].map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className="block text-sm font-semibold text-gray-700 mb-1">
              {field.label}
            </label>
            <input
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              value={formData[field.name]}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
            />
          </div>
        ))}

        <button
          type="submit"
          className="w-full py-3 mt-4 text-lg font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition"
        >
          Submit Pet Info
        </button>
      </form>
    </div>
  );
};

export default AddPet;
