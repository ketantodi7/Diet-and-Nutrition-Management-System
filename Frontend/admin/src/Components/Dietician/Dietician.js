import React, { useEffect,useContext } from 'react';
import { Link } from 'react-router-dom';
import GlobalContext from '../../Context/GlobalContext/GlobalContext';



const Dietician = () => {
    const context = useContext(GlobalContext);
    const {getDietician, dietician, deleteDietician} = context;

    useEffect(() => {
        getDietician();
    }, [])
    
  return (
    <>
    <div className="container my-4">
        <h2>Dieticians</h2>
        <div className="d-flex justify-content-end">
        <Link to="/dietician/addDietician" className='my-3'> Add Dietician Service <i className="fa-solid fa-plus"></i></Link>
        </div>
        {dietician.length !==  0 ? dietician.map((Detician) => {
          return (
            <div className="card mb-3" style={{}} key={Detician._id}>
              <div className="row g-0">
                <div className="col-md-10">
                  <div className="card-body">
                    <h5 className="card-title">Dietician Name : {Detician.dieticianName}</h5>
                    <p className="card-text"><b>Contact Number :</b> {Detician.dieticianContact}</p>
                    <p className="card-text"><b> Specilization :</b> {Detician.Specialization}</p>
                  </div>
                </div>
                <div className="manage col-2 d-flex flex-column justify-content-center">
                <button type="button" className="btn btn-danger mx-4" onClick={async ()=>{
                  await deleteDietician(Detician._id);
                  getDietician();
                }}>Delete</button>
                <button type="button" className="btn btn-dark"style={{margin:"24px 25px 0px 25px"}}>Manage</button>
                </div>
              </div>
            </div>
          )
        }): <div>No Dietician Found</div>}
      </div>
    </>
  )
}

export default Dietician