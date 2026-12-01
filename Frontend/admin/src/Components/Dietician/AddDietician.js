import React, { useContext, useState } from 'react';
import GlobalContext from '../../Context/GlobalContext/GlobalContext';


const AddDietician = () => {
  const context = useContext(GlobalContext);
  const {addDietician} = context;
  const [dieticianImage, setdieticianImage] = useState("")
    const [DieticianService, setDieticianService] = useState({
      dieticianName:"",
      Specialization:"",
      dieticianContact:"",
    });
    const handleDieticianDetails = (e)=>{
      setDieticianService({...DieticianService, [e.target.name]:e.target.value});
    }

    const handleDieticianImage = (e)=>{
      setdieticianImage(e.target.files[0]);
    }

    const isAnyEmpty = Object.values(DieticianService).some(value => value === "");
    const handleaddDietician = (e)=>{
      if(!dieticianImage){
        console.log("Please Upload A image");
      }
      addDietician(DieticianService,dieticianImage );
      console.log(DieticianService);
      setDieticianService({
        dieticianName:"",
        Specialization:"",
        dieticianContact:"",
      });
      setdieticianImage("");
      e.target.form.reset();

    }
  return (
    <>
    <div className="container">
    <h2 className='mb-5'>Add Dietician Details
    </h2>
      <form className="row g-0">
            <div className="col-md-6 pe-3">
              <label htmlFor="inputProduct" className="form-label">Name Of the Dietician</label>
              <input type="text" className="form-control" value={DieticianService.dieticianName} name='dieticianName' onChange={handleDieticianDetails} id="inputProduct" placeholder='Name of Dietician' />
            </div>
            <div className="col-md-6">
              <label htmlFor="inputPassword4" className="form-label">Specialization</label>
              <input type="text" className="form-control" value={DieticianService.Specialization} name='Specialization' onChange={handleDieticianDetails} id="inputPassword4" placeholder='Specialization' />
            </div>
            <div className="col-md-12">
              <label htmlFor="inputPassword4" className="form-label">Dietician Contact</label>
              <input type="Number" className="form-control" value={DieticianService.dieticianContact} name='dieticianContact' onChange={handleDieticianDetails} id="inputPassword4" placeholder='Dietician Contact' />
            </div>
            <div className="col-12">
              <label htmlFor="inputAddress" className="form-label">Image</label>               
              <input type="file" className="form-control" name='Note' onChange={handleDieticianImage} id="inputProduct" placeholder='Image' />
              {dieticianImage ? <img src={URL.createObjectURL(dieticianImage)} alt="" style={{width:"500px", height:"300px"}} /> : <div>Please add a Image</div> }
              </div>
  
  <button type="button" disabled={isAnyEmpty} onClick={handleaddDietician} className="btn btn-primary btn-block mt-4">Add Dietician Details</button>
  </form>
    </div>
    </>
  )
}

export default AddDietician