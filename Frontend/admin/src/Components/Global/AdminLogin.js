import React, {useState, useContext} from 'react'
import "../../Styles/Admin.css"
import adminContext from '../../Context/AdminContext/AdminContext';


const AdminLogin = () => {
  const context = useContext(adminContext);
  const {LoginAdmin} = context;
  const [Credentials, setCredentials] = useState({email:"", password:""})
  const handleChange = (e)=>{
    setCredentials({...Credentials, [e.target.name]:e.target.value});
  };

  const VerifyAdmin = (e) =>{
    e.preventDefault();
    LoginAdmin(Credentials.email, Credentials.password);
  }

  return (
    <>    
<main className="form-signin w-100 m-auto text-center">
  <form>
    <img className="mb-4" src="static\Logo.jpeg" alt="" width="200" height="180" />
    <h1 className="h3 mb-3 fw-normal"><b>Admin Login</b></h1>

    <div className="form-floating">
      <input type="email" onChange={handleChange} className="form-control" name = "email" id="floatingInput" placeholder="name@example.com" />
      <label htmlFor="floatingInput">Email address</label>
    </div>

    <div className="form-floating">
      <input type="password" onChange={handleChange} className="form-control" name = "password" id="floatingPassword" placeholder="Password" />
      <label htmlFor="floatingPassword">Password</label>
    </div>

    <button onClick={VerifyAdmin} className="btn btn-primary w-100 py-2" type="submit">Sign in</button>
  </form>
</main>
<script src="../assets/dist/js/bootstrap.bundle.min.js"></script>


    </>
  )
}

export default AdminLogin;