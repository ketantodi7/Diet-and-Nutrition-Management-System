import React, { useState } from 'react';
import GlobalContext from './GlobalContext';
import {useNavigate} from "react-router-dom";


const GlobalState = (props) => {
    const navigate = useNavigate();
    const apiurl = process.env.REACT_APP_API;
    
    const gettoken = ()=>{
        if(!localStorage.getItem("token")){
          navigate("/");
        }
        const usertoken = localStorage.getItem("token")
        return usertoken;
      }

    const addDietician = async (dieticianDetails, DieticianImage)=>{
              // Add Image to the database and then return url
      const formdata = new FormData();
      formdata.append("file",DieticianImage );
      const Image = await fetch(`${apiurl}/image/Upload`, {
        method: "POST",
        body: formdata,
      });
      const dataImage = await Image.json();      
      dieticianDetails["dieticianImage"] = dataImage.imageLink;

      
        const response = await fetch(`${apiurl}/dietician/addDietician`,{
            method:"Post",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({"adminid":gettoken(), ...dieticianDetails})
        });
        const data = await response.json();
        console.log(data);
    }
    
    const [dietician, setdietician] = useState([])
    const getDietician = async ()=>{
        const response = await fetch(`${apiurl}/dietician/getDieticianDetails`,{
            method:"Post",
            headers:{
                "Content-Type":"application/json"
            }
        });
        const data = await response.json();
        setdietician(data.Dietician)
    }

    const deleteDietician = async (deticianId)=>{
        const response = await fetch(`${apiurl}/dietician/deleteDietician`,{
            method:"delete",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({"adminid":gettoken(), "id":deticianId})
        });
        const data = await response.json();
        console.log(data);
    };

    // ----------------------------- Diet Plan ------------------------------------------------
    
    const [dietPlan, setdietPlan] = useState([])
    const Dietplan = async ()=>{
        const response = await fetch(`${apiurl}/diet/fetchAdminPlan`,{
            method:"post",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({"adminid":gettoken()})
        });
        const data = await response.json();
        setdietPlan(data.DietPlan);
    } 
    
    const DeleteDietplan = async (dietid)=>{
        const response = await fetch(`${apiurl}/diet/removeDietPlan`,{
            method:"delete",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({"adminid":gettoken(), "id":dietid})
        });
        const data = await response.json();
        console.log(data);
    }  
    
    const addDietPlan = async(Diet)=>{
        const response = await fetch(`${apiurl}/diet/addDietPlan`,{
            method:"post",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({"adminid":gettoken(), ...Diet})
        });
        const data = await response.json();
        console.log(data);

    }
    
    // ----------------------------- Diet Plan End ------------------------------------------------
    return (
        <>
            <GlobalContext.Provider value={{addDietician, getDietician, dietician, deleteDietician, Dietplan, dietPlan,DeleteDietplan, addDietPlan}}>
                {props.children}
            </GlobalContext.Provider>

        </>
    )
}

export default GlobalState