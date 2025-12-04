const searchbox = document.querySelector(".searchbox");
const searchbtn = document.querySelector(".search-btn");
const recipeContainer = document.querySelector(".recipe-container");
const recipedetailscontent=document.querySelector(".recipe-details-content");
const closebtn=document.querySelector(".recipe-close-btn")


 searchbtn.addEventListener("click",(e)=>{
    e.preventDefault();
    const searchinput=searchbox.value.trim();
    if(!searchinput){
        recipeContainer.innerHTML=`<h2>Type The Meal in the search box</h2>`
        return;
    }else{

        fetchrecipes(searchinput);
        
    }
   
    

 });
 closebtn.addEventListener("click",()=>{
    recipedetailscontent.parentElement.style.display="none";

 })

const fetchrecipes = async (query) => {
    
    recipeContainer.innerHTML="<h2>Fetching Recipes...</h2>"
    try {
        
   
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await response.json();
    console.log(data);

    recipeContainer.innerHTML=""
    

    data.meals.forEach(meal => {
        const recipediv = document.createElement("div");
        recipediv.classList.add('recipe');
       recipediv.innerHTML = `
    <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
    <h3>${meal.strMeal}</h3>
    <p> <span> ${meal.strArea}</span> Dish</p>
       <p> Belongs To <span>  ${meal.strCategory}</span> Category</p>

`
const button =document.createElement("button");
button.classList.add("btn");
button.textContent ="View Recipe";
recipediv.appendChild(button)

button.addEventListener("click",()=>{
    OpenRecipepopup(meal);
    
    
   
    
});

recipeContainer.appendChild(recipediv);


    });
}
catch(error){
  recipeContainer.innerHTML="<h2>⚠️  Error in Fetching Recipes...</h2>"
}
    
}
// function to fetch ingredients and measurements
const fetchIngredents=(meal)=>{
    let ingredientslist= "";

    for(let i=1; i<=20; i++){
        const ingredient=meal[`strIngredient${i}`]
        if(ingredient){
            const measure = meal[`strMeasure${i}`]
            ingredientslist += `<li>${measure} ${ingredient}</li>`
        }
        else{
          break
        }
    }
    return ingredientslist;

    
   


}

const OpenRecipepopup = (meal) => {
    recipedetailscontent.innerHTML =`
    <h2>${meal.strMeal}</h2>
    <h3>Ingredents:</h3>
     <ul>${fetchIngredents(meal)}</ul>
     <div>
     <h3>Instructions:</h3>
     <p>${meal.strInstructions}</p>
     
     </div>
    
    `
    recipedetailscontent.parentElement.style.display="block";

}