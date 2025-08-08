import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Submission } from '../GlobalSubmission/Submission';
import { toast } from 'react-toastify';

const Rescue = () => {
  const { rescueSubmissions, setRescueSubmissions } = useContext(Submission);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const submission = Object.fromEntries(formData.entries());
    setRescueSubmissions([...rescueSubmissions, submission]);
    toast.success('Rescue request submitted successfully!');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-purple-50 flex flex-col items-center justify-center p-4">
      <section className="bg-gradient-to-r from-blue-100 to-purple-100 p-8 rounded-lg shadow-lg text-center max-w-4xl w-full">
        <h2 className="text-3xl font-bold text-blue-900 mb-4">Join as a Rescuer</h2>
        <p className="text-gray-700 mb-6">
          Partner with us to help pets find their forever homes. Fill out the form below to join our rescue network.
        </p>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {/* User Info Section */}
          <h3 className="md:col-span-2 text-xl font-semibold text-blue-800 mt-4 mb-2">Your Information</h3>

          <div>
            <label className="font-medium">Full Name</label>
            <input name="fullName" type="text" required className="w-full p-2 border rounded mt-1" />
          </div>
          <div>
            <label className="font-medium">Organization Name (optional)</label>
            <input name="organization" type="text" className="w-full p-2 border rounded mt-1" />
          </div>
          <div>
            <label className="font-medium">Email</label>
            <input name="email" type="email" required className="w-full p-2 border rounded mt-1" />
          </div>
          <div>
            <label className="font-medium">Phone</label>
            <input name="phone" type="tel" required className="w-full p-2 border rounded mt-1" />
          </div>
          <div className="md:col-span-2">
            <label className="font-medium">Address</label>
            <textarea name="address" required className="w-full p-2 border rounded mt-1" />
          </div>
          <div className="md:col-span-2">
            <label className="font-medium">Your Experience in Rescue</label>
            <textarea name="experience" required className="w-full p-2 border rounded mt-1" />
          </div>
          <div className="md:col-span-2">
            <label className="font-medium">Why do you want to join as a rescuer?</label>
            <textarea name="motivation" required className="w-full p-2 border rounded mt-1" />
          </div>

          {/* Medical Treatment Section */}
          <div className="md:col-span-2 md:grid md:grid-cols-2 md:gap-6">
            <div>
              <label className="font-medium">Can you provide medical treatment?</label>
              <select name="canProvideMedical" required className="w-full p-2 border rounded mt-1">
                <option value="">Select an option</option>
                <option value="yes">Yes, we can provide medical treatment</option>
                <option value="no">No, we cannot provide medical treatment</option>
              </select>
            </div>
            <div>
              <label className="font-medium">Medical capabilities (equipment, vet partnerships, etc.)</label>
              <textarea name="medicalDetails" className="w-full p-2 border rounded mt-1" />
            </div>
          </div>

          {/* Pet Info Section */}
          <h3 className="md:col-span-2 text-xl font-semibold text-purple-800 mt-6 mb-2">Pet Information</h3>

          <div>
            <label className="font-medium">Pet Name</label>
            <input name="petName" type="text" required className="w-full p-2 border rounded mt-1" />
          </div>
          <div>
            <label className="font-medium">Type of Pet</label>
            <input name="petType" type="text" required className="w-full p-2 border rounded mt-1" />
          </div>
          <div>
            <label className="font-medium">Breed</label>
            <input name="petBreed" type="text" className="w-full p-2 border rounded mt-1" />
          </div>
          <div>
            <label className="font-medium">Pet Age</label>
            <input name="petAge" type="text" className="w-full p-2 border rounded mt-1" />
          </div>
          <div>
            <label className="font-medium">Location Found</label>
            <input name="petLocation" type="text" required className="w-full p-2 border rounded mt-1" />
          </div>
          <div>
            <label className="font-medium">Image URL</label>
            <textarea name="petHealthNotes" className="w-full p-2 border rounded mt-1" />
          </div>
          <div className="md:col-span-2">
            <label className="font-medium">Is the pet injured?</label>
            <select name="isInjured" required className="w-full p-2 border rounded mt-1">
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
              <option value="unsure">Not Sure</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="md:col-span-2 flex flex-col sm:flex-row gap-4 mt-4">
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition w-full sm:w-auto"
            >
              Submit
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition w-full sm:w-auto"
            >
              Cancel
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default Rescue;
