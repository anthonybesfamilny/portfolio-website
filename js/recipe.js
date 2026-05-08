recipes = JSON.parse(localStorage.getItem("recipes")) || [];
const index = localStorage.getItem("recipeIndex");

recipe = recipes[index];

// set page title to recipe name
document.title = recipe.name;

// set elements in html to corresponding values
document.getElementById("recipe-name").textContent = recipe.name;
document.getElementById("recipe-description").textContent = recipe.description;

// display ingredients in a list
const ingredientsArray = recipe.ingredients.split("\n");
const ul = document.createElement("ul");
ingredientsArray.forEach(ingredient => {
    const li = document.createElement("li");
    li.textContent = ingredient;
    ul.appendChild(li);
});
document.getElementById("recipe-ingredients").appendChild(ul);

document.getElementById("recipe-steps").textContent = recipe.steps;
document.getElementById("recipe-difficulty").textContent = recipe.difficulty;
