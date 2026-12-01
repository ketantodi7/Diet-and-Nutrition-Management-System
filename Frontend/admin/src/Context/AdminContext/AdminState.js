import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import AdminContext from './AdminContext'

const AdminState = (props) => {
  const apiRoute = process.env.REACT_APP_API; // api route 


// ----------------------------- Get for Api Call -----------------------------------------------
const getToken = ()=>{
  const token = localStorage.getItem('token');
  if(!token){
    return checkLogin();
  }
  return token;
}

// ----------------------------- Get for Api Call End -----------------------------------------------


// ---------------- Admin Login State Check and Update -------------------------------
  const [Adminlogged, setAdminlogged] = useState(false);

  const adminlogged = (logged)=>{
    setAdminlogged(logged);
  }

// ------------------------- Admin Login and Check ----------------------------------------------


  // ---------------to show Alert on the screen with a custom message-----------------------------------------

  const [Alert, setAlert] = useState(null);

  const showAlert = (Type, message) => {
    setAlert({
      Type,
      message
    });
  }

  const hideAlert = () => {
    setAlert(null);
  }

  // -------------------------------------- ShowAlert -------------------------------------------------------

  // ------------------------------------- Check Login Token  ------------------------------------------------------

  const navigate = useNavigate();
  const checkLogin = async () => {
    const authtoken = localStorage.getItem('token');
    if (!authtoken) {
      adminlogged(false);
      return navigate("./Adminlogin")
    };
    const response = await fetch(`${apiRoute}/admin/checkAdmin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ "adminid": authtoken }), // the token name should be send using "" adminid "" as the key and nothing else for authentiation
    });
    const data = await response.json();
    if (data.error === true || data.InvalidToken === true) {
      adminlogged(false);
      return navigate("./Adminlogin");
    }
    adminlogged(true);
  }
  
  // ------------------------------------------ Check Token -------------------------------------------


  // --------------------------------------- Verify Admin for login ------------------------------------
  const LoginAdmin = async (email, password) => {
    const response = await fetch(`${apiRoute}/admin/adminlogin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ "email": email, "password": password }),
    });
    const data = await response.json();
    if (data.Success === true && data) {
      localStorage.setItem("token", data.Token);
      showAlert("success", "Login Success");
      adminlogged(true);
      return navigate("/home");
    }
    return data;
  }
  // -------------------------------------------- Verify Admin Login ---------------------------------------



  return (
    <AdminContext.Provider value={{ checkLogin, LoginAdmin, showAlert, hideAlert, Alert, Adminlogged, adminlogged, getToken }} >
      {props.children}
    </AdminContext.Provider>
  )
}

export default AdminState;