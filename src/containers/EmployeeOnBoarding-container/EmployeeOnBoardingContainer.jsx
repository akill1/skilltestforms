// containers/EmployeeOnBoarding-container/EmployeeOnBoardingContainer.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import EmployeeLanding from '../../components/EmployeeLanding/EmployeeLanding';

// --- 1. Import your new page ---
import OnboardNewEmployeePage from '../../components/EmployeeLanding/OnboardNewEmployeePage/OnboardNewEmployeePage';

// import OnBoardingStatusContainer from '../OnBoardingStatusContainer/OnBoardingStatusContainer';

const EmployeeOnBoardingContainer = () => {
  return (
    <Routes>
      {/* Default route: /scopes/employee/ */}
      <Route path="/" element={<EmployeeLanding />} />

      {/* --- 2. Add the route for your new form --- */}
      {/* Route: /scopes/employee/new */}
      <Route path="/new" element={<OnboardNewEmployeePage />} />

      {/* Route: /scopes/employee/status */}
      {/* <Route path="/status" element={<OnBoardingStatusContainer />} /> */}
      
      {/* Route: /scopes/employee/manage */}
      {/* <Route path="/manage" element={<div>Employee Management Page</div>} /> */}
    </Routes>
  );
};

export default EmployeeOnBoardingContainer;