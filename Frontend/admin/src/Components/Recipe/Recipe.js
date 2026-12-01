import React, { useContext, useEffect } from 'react';
import RecipebookContext from '../../Context/RecipeContext/RecipebookContext';
import { Link } from 'react-router-dom';



const Recipe = () => {
  const context = useContext(RecipebookContext);
  const { ManageRecipe, FetchRecipe, deleteRecipe } = context;

  useEffect(() => {
    FetchRecipe();
  }, []);

  return (
    <>
      <div className="container my-4">
        <h2>Recipes</h2>
        <div className="d-flex justify-content-end">
        <Link to="/recipe/addrecipe" className='my-3'> Add Recipe <i className="fa-solid fa-plus"></i></Link>
        </div>
        {ManageRecipe.length !==  0 ? ManageRecipe.map((recipe) => {
          return (
            <div className="card mb-3" style={{}} key={recipe._id}>
              <div className="row g-0">
                <div className="col-md-2">
                  <img src={recipe.Image} className="img-fluid rounded-start" alt="No Image Found" style={{ width: "100%", height: "220px" }} />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h5 className="card-title">Recipe Name : {recipe.recipeName}</h5>
                    <p className="card-text">Instruction : {recipe.Instructions}</p>
                    <p className="card-text">Instruction : {recipe.Ingredients}</p>
                    <p className="card-text"><small className="text-body-secondary"><b>Contains</b> : {(() => {
                      var trueKeys = Object.keys(recipe).filter(key => recipe[key] === true);
                      trueKeys = trueKeys.join(', ');
                      return trueKeys;
                    })()} </small></p>
                  </div>
                </div>
                <div className="manage col-2 d-flex flex-column justify-content-center">
                <button type="button" className="btn btn-danger mx-4" onClick={async ()=>{
                  await deleteRecipe(recipe._id);
                  FetchRecipe();
                }}>Delete</button>
                <button type="button" className="btn btn-dark"style={{margin:"24px 25px 0px 25px"}}>Manage Recipe</button>
                </div>
              </div>
            </div>
          )
        }): <div>NO Recipe Found</div>}
      </div>
    </>
  )
}

export default Recipe