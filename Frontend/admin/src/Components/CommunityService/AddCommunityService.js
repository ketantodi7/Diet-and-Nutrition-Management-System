import React, { useContext, useState } from 'react';
import CommunityContext from '../../Context/CommunityContext/CommunityContext';

const AddCommunityService = () => {
  const context = useContext(CommunityContext);
  const {addCommunityService} = context;
    const [CommunityService, setCommunityService] = useState({
        serviceName:"",
        serviceDescription:"",
        serviceDate:"",
        serviceTime:"",
        Note:"",
        serviceDestLink:""
    });
    const handleCommunityDetails = (e)=>{
        setCommunityService({...CommunityService, [e.target.name]:e.target.value});
    }

    const isAnyEmpty = Object.values(CommunityService).some(value => value === "");
    const addCommunity = ()=>{
      addCommunityService(CommunityService);
      console.log(CommunityService);
      setCommunityService({
        serviceName:"",
        serviceDescription:"",
        serviceDate:"",
        serviceTime:"",
        Note:"",
        serviceDestLink:""
      })

    }

  return (
    <>
    <div className="container">
    <h2 className='mb-5'>Add Community Service</h2>
      <form className="row g-0">
            <div className="col-md-6 pe-3">
              <label htmlFor="inputProduct" className="form-label">Name Of the Community</label>
              <input type="text" className="form-control" value={CommunityService.serviceName} name='serviceName' onChange={handleCommunityDetails} id="inputProduct" placeholder='Name of Service' />
            </div>
            <div className="col-md-6">
              <label htmlFor="inputPassword4" className="form-label">Service Date</label>
              <input type="date" className="form-control" value={CommunityService.serviceDate} name='serviceDate' onChange={handleCommunityDetails} id="inputPassword4" placeholder='Service Date' />
            </div>
            <div className="col-md-12">
              <label htmlFor="inputPassword4" className="form-label">Community Service Work Description</label>
              <textarea className="form-control" value={CommunityService.serviceDescription} id="exampleFormControlTextarea1" name='serviceDescription' rows="3" onChange={handleCommunityDetails} placeholder='Description'></textarea>
            </div>
            <div className="col-md-12">
              <label htmlFor="inputPassword4" className="form-label">Service Time</label>
              <input type="Number" className="form-control" value={CommunityService.serviceTime} name='serviceTime' onChange={handleCommunityDetails} id="inputPassword4" placeholder='Service Time' />
            </div>
            <div className="col-12">
              <label htmlFor="inputAddress" className="form-label">Note</label>               
              <input type="text" className="form-control" value={CommunityService.Note} name='Note' onChange={handleCommunityDetails} id="inputProduct" placeholder='Note For the volunteering' />
              </div>
            <div className="col-12">
              <label htmlFor="inputAddress" className="form-label">Destination Link</label>
              <input type="text" className="form-control" value={CommunityService.serviceDestLink} name='serviceDestLink' onChange={handleCommunityDetails} id="inputProduct" placeholder='Map Link of Service Destination' />
               
              </div>
  
  <button type="button" disabled={isAnyEmpty} onClick={addCommunity} className="btn btn-primary btn-block mt-4">Add Community Service</button>
  </form>
    </div>
    </>
  )
}

export default AddCommunityService