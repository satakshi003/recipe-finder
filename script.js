const searchBtn = document.getElementById("searchBtn");
const ingredientInput = document.getElementById("ingredientInput");
const recipesContainer = document.getElementById("recipes");

const API_KEY = "b947b740023b4c22bdaf541b969e2b13";

searchBtn.addEventListener("click", () => {
  const ingredients = ingredientInput.value.trim();
if (ingredients === "") {
  showPopup("⚠️ Please enter at least one ingredient!");
  return;
}

function showPopup(message) {
  const popup = document.getElementById("popup");
  popup.textContent = message;
  popup.classList.add("show");

  // Hide after 3 seconds
  setTimeout(() => {
    popup.classList.remove("show");
  }, 3000);
}

  fetchRecipes(ingredients);
});

async function fetchRecipes(ingredients) {
recipesContainer.innerHTML = `
  <div class="loading">
    Loading<span>.</span><span>.</span><span>.</span>
  </div>
`;

  try {
    const response = await fetch(
      `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients}&number=10&apiKey=${API_KEY}`
    );

    const data = await response.json();
    displayRecipes(data);
  } catch (error) {
    recipesContainer.innerHTML = "<p>Something went wrong. Try again!</p>";
    console.error("Error fetching recipes:", error);
  }
}

function displayRecipes(recipes) {
  if (recipes.length === 0) {
    recipesContainer.innerHTML = "<p>No recipes found for given ingredients.</p>";
    return;
  }

  recipesContainer.innerHTML = "";

  recipes.forEach((recipe) => {
    const recipeCard = document.createElement("div");
    recipeCard.classList.add("recipe-card");

    recipeCard.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.title}">
      <div class="recipe-info">
        <h3>${recipe.title}</h3>
        <a href="https://spoonacular.com/recipes/${recipe.title
          .toLowerCase()
          .replace(/ /g, "-")}-${recipe.id}" target="_blank">View Recipe</a>
      </div>
    `;

    recipesContainer.appendChild(recipeCard);
  });
}
