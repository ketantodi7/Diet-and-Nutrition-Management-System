import React, { useState } from 'react';
import CommunityContext from './CommunityContext';
import { useNavigate } from 'react-router-dom';



const CommunityState = (props) => {
    const navigate = useNavigate();
    const gettoken = ()=>{
        if(!localStorage.getItem("token")){
          navigate("/");
        }
        const usertoken = localStorage.getItem("token")
        return usertoken;
      }
    const apiRoute = process.env.REACT_APP_API;
    const [Community, setCommunity] = useState([]);

    const fetchCommunityService = async ()=>{
        const response = await fetch(`${apiRoute}/community/getCommunityDetails`, {
            method:"post",
            headers:{
                'Content-type':"application/json"
            }
        });
        const data = await response.json();
        setCommunity(data.Community);
    }
    
    const addCommunityService = async (communityDetails)=>{
        const response = await fetch(`${apiRoute}/community/CreateService`, {
            method:"post",
            headers:{
                'Content-type':"application/json"
            },
            body:JSON.stringify({"adminid":gettoken(),...communityDetails})
        });
        const data = await response.json();
        console.log(data);
    }

    const deleteCommunityService = async (communityId)=>{
        const response = await fetch(`${apiRoute}/community/deleteCommunity`, {
            method:"delete",
            headers:{
                'Content-type':"application/json"
            },
            body:JSON.stringify({"adminid":gettoken(),"id":communityId})
        });
        const data = await response.json();
        console.log(data);
    }
    return (
        <>
            <CommunityContext.Provider value={{ Community, fetchCommunityService,addCommunityService,deleteCommunityService }}>
                {props.children}
            </CommunityContext.Provider>
        </>
    )
}

export default CommunityState