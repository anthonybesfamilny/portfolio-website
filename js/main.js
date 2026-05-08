// creates the recipes array to hold any current and future recipes
let recipes = JSON.parse(localStorage.getItem("recipes")) || [];
console.log(localStorage); // Log to check if recipes is in localStorage

const form = document.getElementById("recipe-form");
const shadowBottom = document.querySelector(".scroll-shadow");
const shadowTop = document.querySelector(".scroll-shadow-top");

// create an observer to update the scroll shadow if the form size changes
const scrollObserver = new ResizeObserver(updateShadow);
scrollObserver.observe(document.getElementById("recipe-form-content"));

// event listeners
document.getElementById("ingredient-button").addEventListener("click", addIngredient);
document.getElementById("step-button").addEventListener("click", addStep);
form.addEventListener("submit", createRecipe);
form.addEventListener("scroll", updateShadow);

// makes sure the website shows any recipes in local storage when it first loads
updateRecipeContainer();

// adds a new text text box for additional ingredients
function addIngredient() {
    const ingredientList = document.getElementById("ingredient-list");
    const ingredient = document.createElement("input");

    ingredient.type = "text";
    ingredientList.appendChild(ingredient);
}

// adds a new text box for additional recipe steps
function addStep() {
    const stepList = document.getElementById("step-list");
    const step = document.createElement("input");

    step.type = "text";
    stepList.appendChild(step);
}

// creates a recipe object and adds it to local storage
function createRecipe(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const description = document.getElementById("description").value;
    const blog = document.getElementById("blog").value;
    const ingredients = Array.from(document.querySelectorAll("#ingredient-list input")).map(input => input.value).join("\n");
    const steps = Array.from(document.querySelectorAll("#step-list input")).map(input => input.value).map((step, i) => `${i + 1}. ${step}`).join("\n");
    const difficulty = document.getElementById("difficulty").value;

    const recipe = {
        name: name,
        description: description,
        blog: blog,
        ingredients: ingredients,
        steps: steps,
        difficulty: difficulty
    };

    recipes.push(recipe);

    localStorage.setItem("recipes", JSON.stringify(recipes));
    updateRecipeContainer();

    // hide recipe form and reset it
    toggleRecipeForm();
    form.reset();
}

// adds any recipes in local storage to a container 
// to allow the recipes to be clicked on and viewed 
// in a new page
function updateRecipeContainer() {
    const container = document.getElementById("recipe-container");
    container.innerHTML = "";

    recipes.forEach((recipe, index) => {
        const recipeBox = document.createElement("div");
        
        recipeBox.classList.add("recipe-box");

        recipeBox.innerHTML = `
            <h2>${recipe.name}</h2>
            <p>${recipe.description}</p>
            <p><strong>Difficulty: </strong>${recipe.difficulty}</p>
        `;

        // when you click a recipe open it in a new page
        recipeBox.addEventListener("click", () => {
            localStorage.setItem("recipeIndex", index);
            window.open("recipe.html", "_blank");
        });

        container.appendChild(recipeBox);
    });
}

// toggles recipe form visibility
function toggleRecipeForm() {
    let formContainer = document.getElementById("recipe-form-container");
    
    if (window.getComputedStyle(formContainer).display == "none") {
        formContainer.style.display = "flex";
    } else {
        formContainer.style.display = "none";
    }
}

// adds a shadow at the bottom of the form to indicate 
// there is content currently not visible
function updateShadow() {
    const atBottom = form.scrollTop + form.clientHeight >= form.scrollHeight;
    const atTop = form.scrollTop === 0;

    if (atBottom) {
        shadowBottom.style.opacity = 0;
    } else {
        shadowBottom.style.opacity = 1;
    }

    if (atTop) {
        shadowTop.style.opacity = 0;
    } else {
        shadowTop.style.opacity = 1;
    }
}