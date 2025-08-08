
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/navbar.jsx';
import Body from './Home_Pages/body.jsx';
import Home from './Home_Pages/home.jsx';
import Browse from './Browse_Adption/browse.jsx';
import Footer from './Components/footer.jsx';
import PetSliderFeatures from './Home_Pages/PetSliderFeature.jsx';
import Facility from './Home_Pages/Facilities.jsx';
import LastPart from './Home_Pages/lastpart.jsx';
import AdoptForm from './Browse_Adption/AdoptForm.jsx';
import Rescue from './Join_Rescue/rescue.jsx';
import Login from './Login/login.jsx';
import CreateAccount from './Login/createAcc.jsx';
import { SubmissionProvider } from './GlobalSubmission/Submission.jsx';
import AdminPage from '../ADMIN/AdminPannel/AdminPage.jsx';
import AddPet from './Browse_Adption/AddPet.jsx'




const App = () => {
  const [isAdmin, setIsAdmin] = useState(
    localStorage.getItem('isAdmin') === 'true'
  );

  useEffect(() => {
    localStorage.setItem('isAdmin', isAdmin);
  }, [isAdmin]);

  return (
    <SubmissionProvider>
      <Router>
        <Navbar isAdmin={isAdmin} setIsAdmin={setIsAdmin} />

        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <Body />
                <Home />
                <PetSliderFeatures />
                <Facility />
                <LastPart />
              </>
            }
          />
          <Route path="/browse" element={<Browse />} />
     

          <Route path ="/addPet" element={ <AddPet />} />
          <Route path="/adopt" element={<AdoptForm />} />
          <Route path="/rescue" element={<Rescue />} />
          <Route path="/login" element={<Login  />} /> 
          <Route path="/signup" element={<CreateAccount />} />
          <Route path="/admin" element={<AdminPage />}  />
        </Routes>

        <Footer />
      </Router>
    </SubmissionProvider>
  );
};

export default App;
