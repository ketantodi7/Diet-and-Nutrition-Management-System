import React, { useContext, useState } from 'react';
import GlobalContext from '../../Context/GlobalContext/GlobalContext';


const AddDiet = () => {
    const context = useContext(GlobalContext);
    const { addDietPlan} = context;
    const [DietDays, setDietDays] = useState(["","","","","","",""])
      const [DietPlan, setDietPlan] = useState({
        dietName:"",
        dietPurpose:"",
        dietDesc:"",
      });

     const handleDietChange = (index,e)=>{
        const inputs = [...DietDays];
        inputs[index] = e.target.value;
        setDietDays(inputs);
      }
      const handleDietPlanDetails = (e)=>{
        setDietPlan({...DietPlan, [e.target.name]:e.target.value});
      }
  
  
      const isAnyEmpty = Object.values(DietPlan).some(value => value === "");
      const isAnyEmptyPlan = Object.values(DietDays).some(value => value === "");

      const handleaddDiet = ()=>{
        DietPlan["dietplan"] = DietDays;
        addDietPlan(DietPlan);
        console.log(DietPlan);
        setDietPlan({
            dietName:"",
            dietPurpose:"",
            dietDesc:"",
        });
        setDietDays(["","","","","","",""])
  
      }
    return (
      <>
      <div className="container">
      <h2 className='mb-5'>Add Diet Plan Details
      </h2>
        <form className="row g-0">
              <div className="col-md-6 pe-3">
                <label htmlFor="inputProduct" className="form-label">Name Of the Diet</label>
                <input type="text" className="form-control" value={DietPlan.dietName} name='dietName' onChange={handleDietPlanDetails} id="inputProduct" placeholder='Name of Diet' />
              </div>
              <div className="col-md-6">
                <label htmlFor="inputPassword4" className="form-label">Diet Purpose</label>
                <input type="text" className="form-control" value={DietPlan.dietPurpose} name='dietPurpose' onChange={handleDietPlanDetails} id="inputPassword4" placeholder='Purpose' />
              </div>
              <div className="col-md-12 mb-3">
              <label htmlFor="inputPassword4" className="form-label">Diet Small Description</label>
              <input type="text" className="form-control" value={DietPlan.dietDesc} name='dietDesc' onChange={handleDietPlanDetails} id="inputPassword4" placeholder='Description' />
              </div>
              {DietDays.map((day,index)=>{
                return(<div className='col-12 my-2' key={index}>
                <label htmlFor={`diet${index}`} className="form-label">Diet Day {index+1}</label>
              <input type="text" className="form-control" value={DietDays[index]} onChange={(e)=>{
                handleDietChange(index,e);
              }} id={`diet${index}`} placeholder='Enter Diet' />
                </div>)
              })}
    
    <button type="button" disabled={isAnyEmpty || isAnyEmptyPlan} onClick={handleaddDiet} className="btn btn-primary btn-block mt-4">Add Dietician Details</button>
    </form>
      </div>
      </>
    )
}

export default AddDiet