import React, { useContext, useEffect } from 'react';
import GlobalContext from "../../Context/GlobalContext/GlobalContext";
import { Link } from 'react-router-dom';


const Diet = () => {
    const context = useContext(GlobalContext);
    const {Dietplan, dietPlan, DeleteDietplan} = context;
    useEffect(() => {
        Dietplan();
    }, []);
    
  return (
    <>
    <div className="container my-4">
        <h2>Diet Plans</h2>
        <div className="d-flex justify-content-end">
        <Link to="/diet/AddDiet" className='my-3'> Add Dietician Plan <i className="fa-solid fa-plus"></i></Link>
        </div>
        {dietPlan.length !==  0 ? dietPlan.map((Diet) => {
          return (
            <div className="card mb-3" style={{}} key={Diet._id}>
              <div className="row g-0">
                <div className="col-md-10">
                  <div className="card-body">
                    <h5 className="card-title">Diet Name : {Diet.dietName}</h5>
                    <p className="card-text"><b>Purpose :</b> {Diet.dietPurpose}</p>
                    <p className="card-text"><b> Description :</b> {Diet.dietDesc}</p>
                  </div>
                  {Diet.dietplan !== 0 ? Diet.dietplan.map((DayDiet,index)=>{
                   return (<div className="container" key={index}>

                   <div className="card my-4">
                   <p className='mx-3 my-1'><b>Day {index+1}</b></p>
                    <div className="card-body p-0">
                      <p className='ps-4'>{DayDiet}</p>
                    </div>
                   </div>
                  </div>)
                  }):<div>"No Diet Plan To Show"</div>}
                </div>
                <div className="manage col-2 d-flex flex-column justify-content-center">
                <button type="button" className="btn btn-danger mx-4" onClick={async ()=>{
                  await DeleteDietplan(Diet._id);
                  Dietplan();
                }}>Delete</button>
                </div>
              </div>
            </div>
          )
        }): <div>No Diet Plan Found</div>}
      </div>
    </>
  )
}

export default Diet