//When start
var i=0;
var recipes = [
    {
        id: "shrimp-scampi-001",
        img_src:"./images/shrimp-scampi.jpeg",
        title: "Shrimp Scampi",
        description: "Garlicky shrimp in white wine butter sauce",
        rating: 4.8,
        reviews: 356,
        tags: ["Easy", "Seafood"],
        meta: { prepTime: "10 min", cookTime: "10 min", servings: "12 people" },
        ingredients: [
            "400g large shrimp, peeled",
            "300g linguine pasta",
            "6 cloves garlic, minced",
            "1/2 cup white wine",
            "4 tablespoons butter",
            "2 tablespoons olive oil",
            "Fresh parsley, chopped",
            "Lemon juice and zest",
            "Red pepper flakes"
        ],
        instructions: [
            "Bring a large pot of salted water to a boil and cook the linguine.",
            "In a large skillet, melt 2 tbsp butter with olive oil.",
            "Cook shrimp with red pepper flakes until pink, then remove.",
            "Sauté garlic, add wine and lemon juice, and reduce.",
            "Stir in remaining butter and parsley.",
            "Toss shrimp and pasta in the sauce and serve."
        ],
        nutrition: [
            { label: "Calories", value: "520 kcal", icon: "bi-fire", color: "orange" },
            { label: "Protein", value: "36g", icon: "bi-reception-4", color: "blue" },
            { label: "Carbohydrates", value: "54g", icon: "bi-flower1", color: "yellow" },
            { label: "Fat", value: "18g", icon: "bi-droplet-fill", color: "red" },
            { label: "Fiber", value: "3g", icon: "bi-leaf", color: "green" },
            { label: "Sodium", value: "620mg", icon: "bi-box", color: "pink" }
        ],
        chefTips: [
            "Don't overcook shrimp - they cook very quickly",
            "Use good quality white wine for best flavor",
            "Toss pasta in sauce for maximum flavor absorption",
            "Add extra lemon for bright, fresh taste"
        ]
    },
    {
        id: "garlic-ribeye-002",
        img_src:"./images/garlic-ribeye.jpg",

        title: "Garlic Butter Ribeye",
        description: "Pan-seared steak basted with aromatic herbs and garlic",
        rating: 4.9,
        reviews: 128,
        tags: ["Asian", "Easy"],
        meta: { prepTime: "5 min", cookTime: "15 min", servings: "2 people" },
        ingredients: [
            "2 large ribeye steaks",
            "4 tablespoons unsalted butter",
            "3 cloves garlic, smashed",
            "2 sprigs fresh rosemary",
            "1 tablespoon vegetable oil"
        ],
        instructions: [
            "Pat steaks dry and season heavily.",
            "Sear in a hot cast-iron skillet for 3-4 mins per side.",
            "Add butter, garlic, and rosemary.",
            "Baste the steaks with the flavored butter for 2 mins.",
            "Rest for 10 minutes before slicing."
        ],
        nutrition: [
            { label: "Calories", value: "740 kcal", icon: "bi-fire", color: "orange" },
            { label: "Protein", value: "62g", icon: "bi-reception-4", color: "blue" },
            { label: "Carbohydrates", value: "2g", icon: "bi-flower1", color: "yellow" },
            { label: "Fat", value: "54g", icon: "bi-droplet-fill", color: "red" },
            { label: "Fiber", value: "0g", icon: "bi-leaf", color: "green" },
            { label: "Sodium", value: "480mg", icon: "bi-box", color: "pink" }
        ],
        chefTips: [
            "Steak should be room temp before cooking",
            "Cast iron is mandatory for a good crust",
            "Slice against the grain"
        ]
    },
    {
        id: "mushroom-risotto-003",
        img_src:"./images/Mushroom Risotto.jpg",
        title: "Mushroom Risotto",
        description: "Rich and creamy Italian rice dish with earthy mushrooms",
        rating: 4.7,
        reviews: 215,
        tags: ["Asian", "Intermediate"],
        meta: { prepTime: "15 min", cookTime: "30 min", servings: "4 people" },
        ingredients: [
            "1.5 cups Arborio rice",
            "500g mixed mushrooms",
            "4 cups vegetable broth",
            "1/2 cup dry white wine",
            "1 small onion, diced"
        ],
        instructions: [
            "Sauté mushrooms and set aside.",
            "Cook onion in oil until soft, then toast the rice for 2 mins.",
            "Deglaze with wine.",
            "Slowly add warm broth, stirring until absorbed.",
            "Finish with Parmesan and sautéed mushrooms."
        ],
        nutrition: [
            { label: "Calories", value: "380 kcal", icon: "bi-fire", color: "orange" },
            { label: "Protein", value: "12g", icon: "bi-reception-4", color: "blue" },
            { label: "Carbohydrates", value: "58g", icon: "bi-flower1", color: "yellow" },
            { label: "Fat", value: "11g", icon: "bi-droplet-fill", color: "red" },
            { label: "Fiber", value: "4g", icon: "bi-leaf", color: "green" },
            { label: "Sodium", value: "890mg", icon: "bi-box", color: "pink" }
        ],
        chefTips: [
            "Never use cold broth",
            "Stirring releases the starch for creaminess",
            "Don't wash your Arborio rice"
        ]
    }
];

// To save the whole book to local storage:
localStorage.setItem('allRecipes', JSON.stringify(recipes));

console.log(recipes);
display_recipe(i);


//random i
function getRandomIndex() {
    var numbers = [0, 1, 2];
    var random = Math.floor(Math.random() * numbers.length);
    return numbers[random];
}
document.getElementById('tryBtn').onclick = function() {
    i = getRandomIndex();
    display_recipe(i);
}

function display_recipe(i){

var recipe_title = document.getElementById ('recipe-title')
recipe_title.innerText = recipes[i].title;

var description = document.getElementById ('description')
description.innerText = recipes[i].description;
//img
document.getElementById('recipe_img').src = recipes[i].img_src;
//Rating
document.getElementById('rating').innerText = recipes[i].rating;
document.getElementById('reviews').innerText = recipes[i].reviews;
//statistics
document.getElementById('prepTime').innerText = recipes[i].meta.prepTime;
document.getElementById('cookTime').innerText = recipes[i].meta.cookTime;
document.getElementById('servings').innerText = recipes[i].meta.servings;
//Tages
var tagToBadge = {
    'Easy': 'easy-badge',
    'Intermediate': 'intermediate-badge',
    'Asian': 'asian-badge',
     'Seafood': 'seafood-badge' 
};

for (var j = 0; j < recipes[i].tags.length; j++) {
    var tag = recipes[i].tags[j];
    var badgeId = tagToBadge[tag];
    
    if (badgeId) {
        document.getElementById(badgeId).classList.remove('d-none');
    }
}
//Ingredients
var ingredients = ''; 
for (var j = 0; j < recipes[i].ingredients.length; j++) { 
    ingredients += `
        <li class="list-group-item d-flex align-items-center border-0 bg-transparent">
            <span class="badge-step">${j + 1}</span> ${recipes[0].ingredients[j]}
        </li>
    `;
}
document.getElementById('Ingredients').innerHTML = `
    <ol class="list-group list-group-flush custom-list">
        ${ingredients}
    </ol>
`; 

//Instructionsvar 
instructions = '';
for (var j = 0; j < recipes[i].instructions.length; j++) { 
    instructions += `
        <div class="d-flex align-items-start mb-4">
            <div class="instructuins-circle rounded-3 bg-orange d-flex align-items-center justify-content-center text-white fw-bold me-4 flex-shrink-0">
                ${j + 1}
            </div>
            <p class="fs-5 m-0 text-start">
                ${recipes[i].instructions[j]}
            </p>
        </div>
    `;
}

document.getElementById('instructions').innerHTML = instructions; 

//Nutrition
var nutritionHTML = '';

for (var j = 0; j < recipes[i].nutrition.length; j++) {
nutritionHTML += `
    <div class="">
        <div class="d-flex  align-items-center  p-3 rounded-3" style="background:#f8f9fa; overflow:hidden;">
            <div class="d-flex align-items-center justify-content-center rounded-3 flex-shrink-0" 
                 style="background:${recipes[i].nutrition[j].bgColor}; width:48px; height:48px;">
                <i class="bi ${recipes[i].nutrition[j].icon} fs-4" style="color:${recipes[i].nutrition[j].color}"></i>
            </div>
            <span class="text-muted text-truncate" style="min-width:0; flex:1;">${recipes[i].nutrition[j].label}</span>
            <span class="fw-bold flex-shrink-0">${recipes[i].nutrition[j].value}</span>
        </div>
    </div>
`;
}

document.getElementById('nutrition').innerHTML = `
    <div class="row g-3">
        ${nutritionHTML}
    </div>
`;
//chef-tips-container
var tipsHTML = '';

for (var j = 0; j < recipes[i].chefTips.length; j++) {
    tipsHTML += `
        <div class="d-flex align-items-center gap-3 p-3 rounded-3 mb-3" 
             style="background:#fffde7; border-left: 4px solid #f59f00;">
            <div class="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                 style="background:#f59f00; width:32px; height:32px;">
                <i class="bi bi-check text-white fw-bold fs-5"></i>
            </div>
            <span style="color:#2d3436;">${recipes[i].chefTips[j]}</span>
        </div>
    `;
}

document.getElementById('chefTips').innerHTML = tipsHTML;


    // displayRecipe();
}