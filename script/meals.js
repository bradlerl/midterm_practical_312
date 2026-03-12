const recipes = [
    {
        mealName: "Creamy Chicken Skillet",
        image: "./images/creamy-chicken-skillet.webp",
        ingredients: [
            {
                ingredientName: "Panko Breadcrumbs",
                quantity: 1, 
                price: 3.87,
                listName: "3/4 cup panko breadcrumbs"
            },
            {
                ingredientName: "Grated Parmesan Cheese",
                quantity: 1, 
                price: 4.44,
                listName: "2 tablespoons grated Parmesan"
            },
            {
                ingredientName: "Lemon",
                quantity: 1,
                price: 0.64,
                listName: "1 teaspoon lemon zest"
            },
            {
                ingredientName: "Unsalted Butter",
                quantity: 1,
                price: 4.46,
                listName: "1 tablespoon unsalted butter, melted"
            },
            {
                ingredientName: "Extra-Virgin Olive Oil",
                quantity: 1,
                price: 7.38,
                listName: "2 tablespoons extra-virgin olive oil"
            },
            {
                ingredientName: "Leek",
                quantity: 2,
                price: 0.96,
                listName: "2 medium leeks, white and light green parts only, halved lengthwise, thinly sliced and rinsed well"
            },
            {
                ingredientName: "Carrot",
                quantity: 2,
                price: 0.75,
                listName: "2 medium carrots, chopped"
            },
            {
                ingredientName: "Rib Celery",
                quantity: 1, 
                price: 1.88,
                listName: "1 rib celery, thinly sliced"
            },
            {
                ingredientName: "Russet Potato",
                quantity: 1,
                price: 0.83,
                listName: "1 medium russet potato, peeled and diced (about 10 ounces)"
            },
            {
                ingredientName: "Cremini Mushrooms",
                quantity: 1,
                price: 3.82,
                listName: "8 ounces cremini mushrooms, trimmed and sliced"
            },
            {
                ingredientName: "Kosher Salt",
                quantity: 1,
                price: 2.22,
                listName: "Kosher salt"
            },
            {
                ingredientName: "Ground Black Pepper",
                quantity: 1,
                price: 7.12,
                listName: "Freshly ground black pepper"
            },
            {
                ingredientName: "Thyme Leaves",
                quantity: 1,
                price: 10.00,
                listName: "2 teaspoons chopped fresh thyme leaves"
            },
            {
                ingredientName: "All-Purpose Flour",
                quantity: 1,
                price: 2.98,
                listName: "3 tablespoons all-purpose flour"
            },
            {
                ingredientName: "Low-Sodium Chicken Broth",
                quantity: 1,
                price: 1.98,
                listName: "1 1/2 cups low-sodium chicken broth"
            },
            {
                ingredientName: "Chicken Breast",
                quantity: 1,
                price: 9.94,
                listName: "2 cups chopped cooked boneless, skinless chicken breast (about 9 ounces)"
            },
            {
                ingredientName: "Heavy Cream",
                quantity: 1,
                price: 2.96,
                listName: "1/4 cup heavy cream"
            },
            {
                ingredientName: "Italian Parsley",
                quantity: 1,
                price: 1.96,
                listName: "1/4 cup chopped fresh Italian parsley, plus more for garnish"
            },
            {
                ingredientName: "Reduced-Fat Cream Cheese",
                quantity: 1,
                price: 4.86,
                listName: "2 ounces reduced-fat cream cheese, cut into pieces"
            },
            {
                ingredientName: "Lemon Juice",
                quantity: 1, 
                price: 2.37,
                listName: "2 teaspoons fresh lemon juice"
            }
        ]
    },
    {
        mealName: "Healthy Rice Cooker Garlic Shrimp with Chorizo",
        image: "./images/garlic-shrimp.webp",
        ingredients: [
            {
                ingredientName: "Regular Olive Oil",
                quantity: 1,
                price: 5.94,
                listName: "2 tablespoons olive oil"
            },
            {
                ingredientName: "Sherry Cooking Wine",
                quantity: 1,
                price: 3.97,
                listName: "1 tablespoon sherry"
            },
            {
                ingredientName: "Paprika",
                quantity: 1,
                price: 2.50,
                listName: "1 teaspoon paprika"
            },
            {
                ingredientName: "Garlic",
                quantity: 1,
                price: 0.72,
                listName: "6 cloves garlic, minced"
            },
            {
                ingredientName: "Kosher Salt",
                quantity: 1,
                price: 2.22,
                listName: "Kosher salt"
            },
            {
                ingredientName: "Ground Black Pepper",
                quantity: 1,
                price: 7.12,
                listName: "Freshly ground black pepper"
            },
            {
                ingredientName: "Jumbo Shrimp",
                quantity: 1,
                price: 18.47,
                listName: "1 pound peeled and deveined jumbo shrimp"
            },
            {
                ingredientName: "Chorizo",
                quantity: 1,
                price: 1.50,
                listName: "6 ounces fully-cooked chorizo, casings removed, chopped"
            },
            {
                ingredientName: "Red Bell Pepper",
                quantity: 1,
                price: 1.52,
                listName: "1 red bell pepper, finely chopped"
            },
            {
                ingredientName: "Red Onion",
                quantity: 1,
                price: 0.91,
                listName: "1 small onion, thinly sliced"
            },
            {
                ingredientName: "Long-Grain Rice",
                quantity: 1,
                price: 1.78,
                listName: "2 cups long-grain rice"
            },
            {
                ingredientName: "Red Pepper Flakes",
                quantity: 1,
                price: 5.98,
                listName: "Pinch crushed red pepper flakes"
            },
            {
                ingredientName: "Italian Parsley",
                quantity: 1,
                price: 1.96,
                listName: "1 cup fresh flat-leaf parsley, finely chopped, plus more for serving"
            },
            {
                ingredientName: "Lemon",
                quantity: 1,
                price: 0.64,
                listName: "Juice of 1/2 lemon, plus slices for serving"
            },
        ]
    },
    {
        mealName: "Herbed Lentils with Spinach and Tomatoes",
        image: "./images/herbed-lentils.webp",
        ingredients: [
            {
                ingredientName: "French Lentils",
                quantity: 1,
                price: 17.71,
                listName: "1 cup French lentils"
            },
            {
                ingredientName: "Gallon of Water",
                quantity: 1,
                price: 1.37,
                listName: "2 cups water"
            },
            {
                ingredientName: "Regular Olive Oil",
                quantity: 1,
                price: 5.94,
                listName: "2 tablespoons olive oil"
            },
            {
                ingredientName: "Diced Shallots",
                quantity: 1,
                price: 8.19,
                listName: "2 tablespoons diced shallots"
            },
            {
                ingredientName: "Baby Spinach",
                quantity: 1,
                price: 2.18,
                listName: "3 cups baby spinach leaves (about 3 ounces)"
            },
            {
                ingredientName: "Grape Tomatoes Pack",
                quantity: 1,
                price: 2.27,
                listName: "1 cup halved grape tomatoes (about 1/2 pint)"
            },
            {
                ingredientName: "Fresh Basil Leaves",
                quantity: 1,
                price: 1.92,
                listName: "1/4 cup chopped fresh basil leaves"
            },
            {
                ingredientName: "Italian Parsley",
                quantity: 1,
                price: 1.96,
                listName: "1 cup chopped fresh flat-leaf parsley"
            },
            {
                ingredientName: "Fresh Mint Leaves",
                quantity: 1,
                price: 12.99,
                listName: "1/4 cup chopped fresh mint leaves"
            },
            {
                ingredientName: "Lemon Juice",
                quantity: 1, 
                price: 2.37,
                listName: "2 tablespoons fresh lemon juice"
            },
            {
                ingredientName: "Regular Salt",
                quantity: 1,
                price: 0.84,
                listName: "1/2 teaspoon salt"
            },
            {
                ingredientName: "Ground Black Pepper",
                quantity: 1,
                price: 7.12,
                listName: "1/4 teaspoon freshly ground black pepper"
            }
        ]
    },
    {
        mealName: "Air Fryer Pomegranate-Glazed Salmon",
        image: "./images/pomegranate-glazed-salmon.webp",
        ingredients: [
            {
                ingredientName: "Pomegranate Molasses",
                quantity: 1,
                price: 9.99,
                listName: "2 tablespoons pomegranate molasses"
            },
            {
                ingredientName: "Sweet Chili Sauce",
                quantity: 1,
                price: 4.48,
                listName: "1 1/2 teaspoons sweet chili sauce"
            },
            {
                ingredientName: "Low-Sodium Soy Sauce",
                quantity: 1,
                price: 14.99,
                listName: "1 1/2 teaspoons low-sodium soy sauce"
            },
            {
                ingredientName: "Garlic",
                quantity: 1,
                price: 0.72,
                listName: "1 clove garlic, grated"
            },
            {
                ingredientName: "Honey",
                quantity: 1,
                price: 3.74,
                listName: "2 teaspoons honey"
            },
            {
                ingredientName: "Lime",
                quantity: 1,
                price: 0.20,
                listName: "Juice of 1 lime"
            },
            {
                ingredientName: "Kosher Salt",
                quantity: 1,
                price: 2.22,
                listName: "Kosher salt"
            },
            {
                ingredientName: "Ground Black Pepper",
                quantity: 1,
                price: 7.12,
                listName: "Freshly ground black pepper"
            },
            {
                ingredientName: "Salmon Fillet",
                quantity: 4,
                price: 21.53,
                listName: "Four 8-ounce center-cut skinless salmon fillets"
            },
            {
                ingredientName: "Pomegranate Arils",
                quantity: 1,
                price: 3.76,
                listName: "1/2 cup pomegranate arils"
            },
            {
                ingredientName: "Fresh Cilantro Bunch",
                quantity: 1,
                price: 0.83,
                listName: "1/4 cup fresh cilantro leaves, finely chopped"
            },
            {
                ingredientName: "Regular Olive Oil",
                quantity: 1,
                price: 5.94,
                listName: "1 tablespoon olive oil"
            },
            {
                ingredientName: "Serrano Pepper",
                quantity: 1,
                price: 0.62,
                listName: "1 serrano pepper, seeded and finely chopped"
            }
        ]
    },
    {
        mealName: "Beans Parmesan",
        image: "./images/beans-parmesan.webp",
        ingredients: [
            {
                ingredientName: "Regular Olive Oil",
                quantity: 1,
                price: 5.94,
                listName: "1/4 cup plus 3 tablespoons olive oil"
            },
            {
                ingredientName: "Yellow Onion",
                quantity: 1,
                price: 0.62,
                listName: "1/2 small yellow onion, finely diced (about 1/2 cup)"
            },
            {
                ingredientName: "Garlic",
                quantity: 1,
                price: 0.72,
                listName: "6 cloves garlic, thinly sliced"
            },
            {
                ingredientName: "Kosher Salt",
                quantity: 1,
                price: 2.22,
                listName: "Kosher salt"
            },
            {
                ingredientName: "Ground Black Pepper",
                quantity: 1,
                price: 7.12,
                listName: "Freshly ground black pepper"
            },
            {
                ingredientName: "Dried Oregano",
                quantity: 1,
                price: 4.96,
                listName: "1/2 teaspoon dried oregano"
            },
            {
                ingredientName: "Red Pepper Flakes",
                quantity: 1,
                price: 5.98,
                listName: "1/4 teaspoon red pepper flakes"
            },
            {
                ingredientName: "28oz Can of Whole Peeled Tomatoes",
                quantity: 1,
                price: 1.96,
                listName: "One 28-ounce can whole peeled tomatoes, crushed by hand"
            },
            {
                ingredientName: "Panko Breadcrumbs",
                quantity: 1, 
                price: 3.87,
                listName: "1 cup panko breadcrumbs"
            },
            {
                ingredientName: "Grated Parmesan Cheese",
                quantity: 1, 
                price: 4.44,
                listName: "1/3 cup plus 1/4 cup grated Parmesan"
            },
            {
                ingredientName: "15.5oz Can of Cannelini Beans",
                quantity: 2,
                price: 1.37,
                listName: "Two 15.5-ounce cans cannelini beans, drained and rinsed"
            },
            {
                ingredientName: "Shredded Mozzarella Cheese",
                quantity: 1,
                price: 5.94,
                listName: "1 1/2 cups shredded mozzarella (about 6 ounces)"
            },
            {
                ingredientName: "Fresh Basil Leaves",
                quantity: 1,
                price: 1.92,
                listName: "Fresh basil leaves, thinly sliced, for garnish"
            }
        ]
    }
];