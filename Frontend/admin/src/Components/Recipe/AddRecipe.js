import React, { useContext, useState } from 'react';
import RecipebookContext from '../../Context/RecipeContext/RecipebookContext';
import { Link } from 'react-router-dom';

const AddRecipe = () => {
  const context = useContext(RecipebookContext);
  const {AddRecipe, FetchRecipe} = context;
  const [recipeImage, setrecipeImage] = useState("");

  const [Recipeinfo, setRecipeinfo] = useState({
    recipeName:"", 
    nutritionalValue:"",
    dairy:"",
    vegan:"",
    vegetarian:"",
    egg:"",
    Ingredients:"",
    Instructions:"",
    nonVegetarian:""
  });

  
  const handleImage = (e)=>{
    console.log(e.target.files[0]);
    setrecipeImage(e.target.files[0]);
  }
  
  const handleRecipeDetail = (e)=>{
    setRecipeinfo({...Recipeinfo, [e.target.name]:e.target.value});
  }
  const isAnyEmpty = Object.values(Recipeinfo).some(value => value === "");
  
  const addRecipe = ()=>{
    if(recipeImage.length === 0){
      return console.log("Upload Image to Add Recipe")
    }
    AddRecipe(Recipeinfo, recipeImage);
    FetchRecipe();
    setRecipeinfo({
      recipeName:"", 
      nutritionalValue:"",
      dairy:"",
      vegan:"",
      vegetarian:"",
      egg:"",
      Ingredients:"",
      Instructions:"",
      nonVegetarian:""
    });
    setrecipeImage("");
  
  }
  
  
  return (
    <>
    <div className="container my-4 d-flex justify-content-center align-items-center flex-column">
        <div className="formCon">
            <h2 className='mb-5'>ADD RECIPE</h2>
    <form className="row g-0">
            <div className="col-md-6 pe-3">
              <label htmlFor="inputProduct" className="form-label">Name Of the Recipe</label>
              <input type="text" className="form-control" value={Recipeinfo.recipeName} name='recipeName' onChange={handleRecipeDetail} id="inputProduct" placeholder='Name of Recipe' />
            </div>
            <div className="col-md-6">
              <label htmlFor="inputPassword4" className="form-label">nutritionalValue</label>
              <input type="Number" className="form-control" value={Recipeinfo.nutritionalValue} name='nutritionalValue' onChange={handleRecipeDetail} id="inputPassword4" placeholder='Nutrition Value in Numbers ' />
            </div>
            <div className="col-md-12">
              <label htmlFor="inputPassword4" className="form-label">Ingredients</label>
              <textarea className="form-control" value={Recipeinfo.Ingredients} id="exampleFormControlTextarea1" name='Ingredients' rows="3" onChange={handleRecipeDetail} placeholder='Ingredients'></textarea>
            </div>
            <div className="col-md-12">
              <label htmlFor="inputPassword4" className="form-label">Instructions</label>
              <textarea className="form-control" id="exampleFormControlTextarea1" rows="3" value={Recipeinfo.Instructions} name='Instructions' onChange={handleRecipeDetail} placeholder='Give Instruction'></textarea>
              {/* <input type="textarea" className="form-control" value={Recipeinfo.Instructions} name='Instructions' onChange={handleRecipeDetail} id="inputPassword4" placeholder='Give Instruction' /> */}
            </div>
            <div className="col-6 pe-3">
              <label htmlFor="inputAddress" className="form-label">dairy</label>
              <select id="inputState" value={Recipeinfo.dairy} className="form-select" name='dairy' onChange={handleRecipeDetail}>
                <option value=""> Choose  </option>
                <option value="true"> True </option>
                <option value="false"> False </option>
              </select>                
              </div>
            <div className="col-6">
              <label htmlFor="inputAddress" className="form-label">egg</label>
              <select id="inputState" value={Recipeinfo.egg} className="form-select" name='egg' onChange={handleRecipeDetail}>
                <option value=""> Choose </option>
                <option value="true"> True </option>
                <option value="false"> False </option>
              </select>                
              </div>
            <div className="col-6 pe-3">
              <label htmlFor="inputAddress2" className="form-label">vegan</label>
              <select id="inputState" value={Recipeinfo.vegan} className="form-select" name='vegan' onChange={handleRecipeDetail}>
                <option value=""> Choose </option>
                <option value="true"> True </option>
                <option value="false"> False </option>
              </select>           
              </div>
            <div className="col-6">
              <label htmlFor="inputAddress2" className="form-label">vegetarian</label>
              <select id="inputState" value={Recipeinfo.vegetarian} className="form-select" name='vegetarian' onChange={handleRecipeDetail}>
                <option value=""> Choose </option>
                <option value="true"> True </option>
                <option value="false"> False </option>
              </select>                
              </div>
            <div className="col-md-4 pe-3 pe-3">
              <label htmlFor="inputState" className="form-label">nonVegetarian</label>
              <select id="inputState" value={Recipeinfo.nonVegetarian} className="form-select" name='nonVegetarian' onChange={handleRecipeDetail}>
                <option value=""> Choose  </option>
                <option value="true"> True </option>
                <option value="false"> False </option>
              </select>          
              </div>
            <div className="col-md-4 ">
              <label htmlFor="inputState" className="form-label">Image</label>
              <input type="file" className="form-control mb-4" name='Instructions' onChange={handleImage} id="inputPassword4" placeholder='Email' />
              {recipeImage ? <img src={URL.createObjectURL(recipeImage)} alt="" style={{width:"500px", height:"300px"}} /> : <div>Please add a Image</div> }
              </div>
  
  <button type="button" disabled={isAnyEmpty} onClick={addRecipe} className="btn btn-primary btn-block mb-4">Add Recipe</button>
  </form>
        </div>
  </div>
    </>
  )
  }

export default AddRecipe