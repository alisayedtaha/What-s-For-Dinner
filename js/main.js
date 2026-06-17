const recipes = [
    {
        title: "French Onion Soup",
        subtitle: "Rich beef broth with caramelized onions and melted cheese",
        rating: "4.7",
        reviews: "267",
        difficulty: "Medium",
        category: "American",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
        prep: "15 min",
        cook: "60 min",
        servings: "4 people",

        ingredients: [
            "4 large onions",
            "4 tablespoons butter",
            "1 liter beef broth",
            "1/2 cup white wine",
            "2 bay leaves",
            "Fresh thyme",
            "Baguette slices",
            "Gruyère cheese"
        ],

        instructions: [
            "Melt butter in a large pot.",
            "Cook onions until caramelized.",
            "Add wine and stir.",
            "Add broth and herbs.",
            "Simmer for 15 minutes.",
            "Top with bread and cheese then broil."
        ],

        nutrition: {
            calories: "320",
            protein: "18g",
            carbs: "24g",
            fat: "14g",
            fiber: "3g",
            sodium: "890mg"
        },

        tips: [
            "Cook onions slowly for best flavor.",
            "Use Gruyère cheese.",
            "Prepare a day ahead.",
            "Serve immediately."
        ]
    },

    {
        title: "Chicken Alfredo Pasta",
        subtitle: "Creamy pasta with grilled chicken and parmesan",
        rating: "4.9",
        reviews: "354",
        difficulty: "Easy",
        category: "Italian",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
        prep: "10 min",
        cook: "25 min",
        servings: "3 people",

        ingredients: [
            "300g pasta",
            "2 chicken breasts",
            "1 cup cream",
            "Parmesan cheese",
            "Garlic",
            "Salt",
            "Pepper"
        ],

        instructions: [
            "Cook pasta until al dente.",
            "Season and grill chicken.",
            "Prepare cream sauce.",
            "Add parmesan.",
            "Mix pasta with sauce.",
            "Serve with chicken slices."
        ],

        nutrition: {
            calories: "540",
            protein: "32g",
            carbs: "48g",
            fat: "24g",
            fiber: "4g",
            sodium: "650mg"
        },

        tips: [
            "Don't overcook pasta.",
            "Use fresh parmesan.",
            "Add parsley for garnish.",
            "Serve hot."
        ]
    },

    {
        title: "Beef Burger",
        subtitle: "Juicy beef burger with fresh vegetables",
        rating: "4.6",
        reviews: "539",
        difficulty: "Intermediate",
        category: "Mediterranean",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
        prep: "20 min",
        cook: "15 min",
        servings: "2 people",

        ingredients: [
            "Burger buns",
            "Beef patties",
            "Cheddar cheese",
            "Tomato",
            "Lettuce",
            "Onion",
            "Burger sauce"
        ],

        instructions: [
            "Season beef patties.",
            "Cook on grill.",
            "Toast burger buns.",
            "Add cheese on patties.",
            "Assemble burger.",
            "Serve with fries."
        ],

        nutrition: {
            calories: "650",
            protein: "35g",
            carbs: "40g",
            fat: "38g",
            fiber: "3g",
            sodium: "980mg"
        },

        tips: [
            "Use 80/20 beef.",
            "Don't press the burger.",
            "Toast buns lightly.",
            "Rest meat before serving."
        ]
    }
];

function changeRecipe() {

    const recipe = recipes[Math.floor(Math.random() * recipes.length)];

    document.getElementById("recipeImage").src = recipe.image;
    document.getElementById("recipeTitle").textContent = recipe.title;
    document.getElementById("recipeSubtitle").textContent = recipe.subtitle;

    document.getElementById("prepTime").textContent = recipe.prep;
    document.getElementById("cookTime").textContent = recipe.cook;
    document.getElementById("servings").textContent = recipe.servings;

    // Ingredients
    let ingredientsHTML = "";

    recipe.ingredients.forEach((item, index) => {
        ingredientsHTML += `
      <div class="ingredient-item">
        <span class="ing-num">${index + 1}</span>
        ${item}
      </div>
    `;
    });

    document.getElementById("ingredientsList").innerHTML = ingredientsHTML;

    // Instructions
    let instructionsHTML = "";

    recipe.instructions.forEach((item, index) => {
        instructionsHTML += `
      <div class="step-item">
        <span class="step-num">${index + 1}</span>
        <span>${item}</span>
      </div>
    `;
    });

    document.getElementById("instructionsList").innerHTML = instructionsHTML;

    // Nutrition
    document.getElementById("calories").textContent =
        recipe.nutrition.calories;

    document.getElementById("protein").textContent =
        recipe.nutrition.protein;

    document.getElementById("carbs").textContent =
        recipe.nutrition.carbs;

    document.getElementById("fat").textContent =
        recipe.nutrition.fat;

    document.getElementById("fiber").textContent =
        recipe.nutrition.fiber;

    document.getElementById("sodium").textContent =
        recipe.nutrition.sodium;
    document.getElementById("rating").textContent =
        recipe.rating;

    document.getElementById("reviews").textContent =
        `(${ recipe.reviews } reviews)`;

    document.getElementById("difficulty").textContent =
        recipe.difficulty;

    document.getElementById("category").textContent =
        recipe.category;

    // Tips
    let tipsHTML = "";

    recipe.tips.forEach(tip => {
        tipsHTML += `
      <div class="tip-item">
        <i class="fa-solid fa-star"></i>
        <span>${tip}</span>
      </div>
    `;
    });

    document.getElementById("tipsList").innerHTML = tipsHTML;
}
window.onload = function () {
    changeRecipe();
};