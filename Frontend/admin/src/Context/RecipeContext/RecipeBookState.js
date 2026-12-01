import React, {useState} from 'react'
import RecipebookContext from './RecipebookContext';
import { useNavigate } from 'react-router-dom';



const RecipebookState = (props) => {
  const navigate = useNavigate();
    const apiRoute = process.env.REACT_APP_API;

    const gettoken = ()=>{
      if(!localStorage.getItem("token")){
        navigate("/");
      }
      const usertoken = localStorage.getItem("token")
      return usertoken;
    }


    const AddRecipe = async (RecipeDetail, recipeImage)=>{
      // Add Image to the database and then return url
      const formdata = new FormData();
      formdata.append("file",recipeImage );
      const Image = await fetch(`${apiRoute}/image/Upload`, {
        method: "POST",
        body: formdata,
      });
      const dataImage = await Image.json();      
      RecipeDetail["Image"] = dataImage.imageLink;

      // Add recipe to the database 
        const response = await fetch(`${apiRoute}/recipe/addRecipe`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({"adminid":gettoken(),...RecipeDetail}), // the token name should be send using "" id "" as the key and nothing else for authentiation
          });
          const data = await response.json();
          console.log(data);
    }

    
    const [ManageRecipe, setManageRecipe] = useState([])
    const FetchRecipe = async ()=>{
      const response = await fetch(`${apiRoute}/recipe/getallrecipes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        }
      });
      const data = await response.json();
      console.log(data);
      setManageRecipe(data.Recipe);
    }

    const deleteRecipe = async (recipeId)=>{
        const response = await fetch(`${apiRoute}/recipe/deleterecipe`, {
          method: "delete",
          headers: {
            "Content-Type": "application/json",
          },
          body:JSON.stringify({"adminid":gettoken(), "id":recipeId})
        });
        const data = await response.json();
        console.log(data);
    }

  return (
    <>
      <RecipebookContext.Provider value={{AddRecipe, ManageRecipe, FetchRecipe, deleteRecipe}}>
        {props.children}
      </RecipebookContext.Provider>
    </>
  )
}

export default RecipebookState