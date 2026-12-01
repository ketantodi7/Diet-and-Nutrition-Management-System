import './App.css';
import { Navbar } from './Components/Global/Navbar';
import {Routes, Route, Navigate, useLocation } from "react-router-dom";
import React, { useContext, useEffect } from 'react';
import AdminLogin from './Components/Global/AdminLogin';
// import AdminState from './Context/AdminContext/AdminState';
// import Alert from './Components/Alert';
import adminContext from './Context/AdminContext/AdminContext';
import AdminHome from './Components/Global/AdminHome';
import RecipebookState from './Context/RecipeContext/RecipeBookState';
import Recipe from './Components/Recipe/Recipe';
import AddRecipe from './Components/Recipe/AddRecipe';
import CommunityService from './Components/CommunityService/CommunityService';
import CommunityState from './Context/CommunityContext/CommunityState';
import AddCommunityService from './Components/CommunityService/AddCommunityService';
import Dietician from './Components/Dietician/Dietician';
import AddDietician from './Components/Dietician/AddDietician';
import Diet from './Components/Diet/Diet';
import AddDiet from './Components/Diet/AddDiet';




function App() {
  
  const location = useLocation();
  const context = useContext(adminContext);
  const {Adminlogged, checkLogin} = context;

  useEffect(() => {
    checkLogin();
    // eslint-disable-next-line
  },[location.pathname])
  return (
    <>
    <RecipebookState>
      <CommunityState>
        
    {Adminlogged && <Navbar />}
    {/* <Alert /> */}
    <div className="row g-0">


      <div className='ViewWindow col'>

    <Routes>
      <Route exact path="/" element={<Navigate replace to="/home" />} />
      <Route exact path="/home" element={<AdminHome/>} />
      <Route exact path="/recipe" element={<Recipe/>} />
      <Route exact path="/recipe/addrecipe" element={<AddRecipe/>} />
      <Route exact path="/community" element={<CommunityService />} />
      <Route exact path="/community/addcommunity" element={<AddCommunityService />} />
      <Route exact path="/dietician" element={<Dietician />} />
      <Route exact path="/dietician/addDietician" element={<AddDietician />} />
      <Route exact path="/diet" element={<Diet />} />
      <Route exact path="/diet/addDiet" element={<AddDiet />} />
      {!Adminlogged ? (<Route exact path="/Adminlogin" element={<AdminLogin/>} />) : (<Route exact path="/home" element={<AdminHome/>} />)}
      
    </Routes>
      </div>
      
    </div>
      </CommunityState>
    </RecipebookState>
    </>
  );
}

export default App;
