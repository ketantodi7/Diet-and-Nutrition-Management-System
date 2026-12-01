import React, { useContext, useEffect } from 'react';
import CommunityContext from '../../Context/CommunityContext/CommunityContext';
import { Link } from 'react-router-dom';


const CommunityService = () => {
    const context = useContext(CommunityContext);
    const { Community, fetchCommunityService, deleteCommunityService} = context;

    useEffect(() => {
      fetchCommunityService();
    }, []);

  return (
    <>
    <div className="container my-4">
        <h2>Community Service</h2>
        <div className="d-flex justify-content-end">
        <Link to="/community/addcommunity" className='my-3'> Add Community Service <i className="fa-solid fa-plus"></i></Link>
        </div>
        {Community.length !==  0 ? Community.map((community) => {
          return (
            <div className="card mb-3" style={{}} key={community._id}>
              <div className="row g-0">
                <div className="col-md-10">
                  <div className="card-body bg-body-tertiary">
                    <h5 className="card-title">Community Service Name : {community.serviceName}</h5>
                    <p className="card-text"><b>Service Time :</b> {community.serviceTime}</p>
                    <p className="card-text"><b>Service Description :</b> {community.serviceDescription}</p>
                    <p className="card-text"><b>Service Date :</b> {community.serviceDate.split("T")[0]}</p>
                    <p className="card-text"><b>Service Destination Link :</b> {community.serviceDestLink}</p>
                  </div>
                </div>
                <div className="manage col-2 d-flex flex-column justify-content-center">
                <button type="button" className="btn btn-danger mx-4" onClick={async ()=>{
                  await deleteCommunityService(community._id);
                  fetchCommunityService();
                }}>Delete</button>
                <button type="button" className="btn btn-dark"style={{margin:"24px 25px 0px 25px"}}>Manage</button>
                </div>
              </div>
            </div>
          )
        }): <div>No Community Service Found</div>}
      </div>
    </>
  )
}

export default CommunityService