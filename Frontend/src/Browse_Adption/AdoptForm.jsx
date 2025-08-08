import React, { useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Submission } from '../GlobalSubmission/Submission';
import AdoptPetImage from '../assets/images/apply.jpg';
import { toast } from 'react-toastify';


const AdoptForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const pet = location.state?.pet;
  const { adoptionSubmissions, setAdoptionSubmissions } = useContext(Submission);

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!pet || !pet._id) {
    toast.error("No pet selected for adoption.");
    return;
  }

  const formData = new FormData(e.target);
  const submission = Object.fromEntries(formData.entries());
  submission.petName = pet?.name || 'Unknown Pet';

  try {
    await axiosInstance.post(`/`, {
      adopterName: submission.fullName,
      adopterEmail: submission.email,
      adopterPhone: submission.tel,
      adopterAge: Number(submission.age),
      address: submission.address,
      experienceWithPets: submission.experience,
      reason: submission.reason,
    });

    setAdoptionSubmissions([...adoptionSubmissions, submission]);
    toast('Application submitted successfully!');
    navigate('/');
  } catch (error) {
    toast.error('Failed to submit application!');
    console.error(error);
  }
};
console.log(AdoptForm)


  return (
    <div className="min-h-screen bg-blue-100 flex flex-col lg:flex-row">
      <div className="flex flex-col justify-center items-center bg-gradient-to-r from-blue-100 to-purple-100 w-full lg:w-1/2 p-8 rounded-lg border border-gray-300 shadow-[0_-8px_15px_-3px_rgba(0,0,0,0.1),0_8px_15px_-3px_rgba(0,0,0,0.1)]">
        <div className="max-w-lg w-full">
          <h2 className="text-3xl font-bold text-center mb-4">Apply to Adopt {pet?.name}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="mb-1 font-medium">Full Name</label>
              <input type="text" name="fullName" required className="border rounded p-2" />
            </div>
            <div className="flex flex-col">
              <label className="mb-1 font-medium">Email</label>
              <input type="email" name="email" required className="border rounded p-2" />
            </div>
            <div className="flex flex-col">
              <label className="mb-1 font-medium">Phone Number</label>
              <input type="tel" name="tel" required className="border rounded p-2" />
            </div>
            <div className="flex flex-col">
              <label className="mb-1 font-medium">Age</label>
              <input type="number" name="age" required className="border rounded p-2" />
            </div>
            <div className="flex flex-col md:col-span-2">
              <label className="mb-1 font-medium">Address</label>
              <textarea name="address" required className="border rounded p-2" />
            </div>
            <div className="flex flex-col md:col-span-2">
              <label className="mb-1 font-medium">Experience with Pets</label>
              <textarea name="experience" required className="border rounded p-2" />
            </div>
            <div className="flex flex-col md:col-span-2">
              <label className="mb-1 font-medium">Why do you want to adopt {pet?.name || 'this pet'}?</label>
              <textarea name="reason" required className="border rounded p-2" />
            </div>
            <div className="md:col-span-2 flex flex-col sm:flex-row gap-4 mt-4">
              <button type="submit" className="bg-blue-600 text-white w-full sm:w-auto flex-1 py-3 rounded-md font-semibold hover:bg-blue-700 transition">
                Submit Application
              </button>
              <button
                type="button"
                onClick={() => navigate('/browse')}
                className="bg-red-800 text-white w-full sm:w-auto flex-1 py-3 rounded-md font-semibold hover:bg-gray-500 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="flex justify-center items-center bg-gradient-to-r from-blue-100 to-purple-100 w-full lg:w-1/2 p-4">
        <img src={AdoptPetImage} alt="Adopt a pet" className="max-h-[80vh] w-auto object-contain rounded-lg shadow" />
      </div>
    </div>
  );
};

export default AdoptForm;
