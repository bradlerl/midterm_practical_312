let ingredientsCheck;
let groceryItems;

const setUpHamburger = () => {
    $("#hamburger").on("click", function () {
        $("#navLinks").toggleClass("show");
    });
};

const addRecipe = () => {
    let newIngredients = [];
    let newControls = `
        <label for="nameInput">Name:</label>
        <input type="text" id="nameInput" size="50" required></br>
        <h5>Ingredients</h5>
        <label for="ingName">Ingredient Name:</label>
        <input type="text" id="ingName" size="50">
        <label for="qty">Required Amount:</label>
        <input type="number" id="qty" size="2">
        <label for="itemPrice">Price:</label>
        <input type="text" id="itemPrice" size="5">
        <label for="recipeLabel">Recipe List Notation (e.g., cups, teaspoons, sliced, etc.):</label>
        <input type="text" id="recipeLabel" size="100">
        <button id="addIngredient" class="btnSecondary">Add Ingredient</button>
        <button id="addMeal" class="btnSecondary">Finish Recipe</button>
    `;
    $(".createRecipe").show().html(newControls);
    $("#addIngredient").on("click", function () {
        ingName = $("#ingName").val();
        $("#ingName").val("");
        quantity = $("#qty").val();
        $("#qty").val("");
        price = parseFloat($("#itemPrice").val());
        $("#itemPrice").val("");
        listName = $("#recipeLabel").val();
        $("#recipeLabel").val("");
        newIngredients.push({
            ingredientName: ingName,
            quantity: quantity,
            price: price,
            listName: listName
        });
    });
    $("#addMeal").on("click", function () {
        mealName = $("#nameInput").val();
        recipes.push({
            mealName: mealName,
            image: "./images/new-image-placeholder.jpg",
            ingredients: newIngredients
        });
        $(".createRecipe").html("");
        console.log(recipes);
    });
};

const showRecipe = () => {
    recipes.forEach((recipe, index) => {
        let totalPrice = 0;
        let listItems = "";

        recipe.ingredients.forEach((ing) => {
            ingTotalPrice = ing.price * ing.quantity;
            totalPrice += ingTotalPrice;
            listItems += `<li>${ing.listName}</li>`;
        });

        const card = `
            <label class="meal-option">
            <input type="checkbox" name="selectedMeals" value="${recipe.mealName}" class="mealCheckbox" hidden>
            <div class="flipCard">
                <div class="flipInner">
                    <div class="flipFront">
                        <div class="cardImage">
                            <img src="${recipe.image}" style="width:100%">
                        </div>
                        <div class="cardInfo">
                            ${recipe.mealName}<br>
                            $${totalPrice.toFixed(2)}
                        </div>
                    </div>
                    <div class="flipBack">
                        <ol>
                            ${listItems}
                        </ol>
                    </div>
                </div>
            </div>
            </label>
        `;
        $(".cardContainer").append(card);
    });
};

const mealSubmit = (event) => {
    // Preventing default so that the form doesn't reload when the form is submitted
    event.preventDefault();

    chosenRecipes = [];

    $(".mealCheckbox:checked").each(function () {
        const mealName = $(this).val();
        recipes.forEach((recipe) => {
            if (recipe.mealName == mealName) {
                chosenRecipes.push(recipe);
            }
        }) 
    });

    // Local storage needs to be used in order to save the values to be used for the other web pages. I used information from w3schools here: https://www.w3schools.com/html/html5_webstorage.asp
    localStorage.setItem("chosenRecipes", JSON.stringify(chosenRecipes));

    console.log(chosenRecipes);
    alert("The recipes you have chosen have been submitted. Now click on the Pantry page for the next step.")
};

const pantrySubmit = (event) => {
    // Preventing default so that the form doesn't reload when the form is submitted
    event.preventDefault();

    let groceryItems = [];

    $(".ownedAmount").each(function () {
        // Using the attribute selector so that the ingredientName is set to the "name" value for each of the input fields in the table.
        const ingredientName = $(this).attr("name");
        const ownedAmount = $(this).val();

        ingredientsCheck.forEach((ingredient) => {
            if (ingredient.ingredientName == ingredientName) {
                const requiredQty = ingredient.quantity;
                const price = ingredient.price;
                
                const requiredCost = requiredQty * price;
                const ownedCost = ownedAmount * price;

                let finalQty;
                let finalCost;

                if (ownedAmount >= requiredQty) {
                    finalQty = 0;
                    finalCost = 0;
                }
                else {
                    finalQty = requiredQty - ownedAmount;
                    finalCost = requiredCost - ownedCost;
                }

                groceryItems.push({
                    ingredientName: ingredientName,
                    neededAmount: finalQty,
                    price: finalCost
                });
            }
        }); 
    });

    // Local storage needs to be used in order to save the values to be used for the other web pages. I used information from w3schools here: https://www.w3schools.com/html/html5_webstorage.asp
    localStorage.setItem("groceryItems", JSON.stringify(groceryItems));
    console.log(groceryItems);
    alert("The values have been submitted, now onto the Grocery List page. You're almost done!")
};

const generateGroceryList = () => {
    const groceryItems = JSON.parse(localStorage.getItem("groceryItems")) || [];

    if (groceryItems == 0) {
        $(".groceryResults").html("<p>No grocery items listed.</p>");
    }

    let tableHTML = `
        <table class="groceryList">
            <thead>
                <tr>
                    <th>Ingredient</th>
                    <th>Amount</th>
                    <th>Price</th>
                </tr>
            </thead>
            <tbody>
    `;

    let totalCost = 0;

    groceryItems.forEach((item) => {
        if (item.neededAmount > 0) {
            totalCost += item.price;

            tableHTML += `
                <tr>
                    <td class="ingredientCell">
                        <label class="groceryItem">
                        <input type="checkbox" class="itemCheck">
                        <span>${item.ingredientName}</span>
                    </td>
                    <td>${item.neededAmount}</td>
                    <td>${item.price}</td>
                </tr>
            `;
        }
    });

    tableHTML += `
        </tbody>
        <tfoot>
            <tr>
                <td colspan="2"><strong>Total</strong></td>
                <td><strong>$${totalCost.toFixed(2)}</strong></td>
            </tr>
        </tfoot>
        </table>
    `;

    $(".groceryResults").html(tableHTML);
}

const showMealPlan = () => {
    console.log("Meal Plan page loaded");
    $("#addRecipe").on("click", addRecipe);
    $("#showRecipe").on("click", showRecipe);
    $("#mealSubmit").on("click", mealSubmit);
}

const showPantry = () => {
    console.log("Pantry page loaded");
    // The chosen recipes acquired from the meal plan page need to be loaded when entering the pantry page. There's also a '|| []' for just in case chosenRecipes is empty.
    const chosenRecipes = JSON.parse(localStorage.getItem("chosenRecipes")) || [];
    console.log(chosenRecipes);

    let table = "";
    ingredientsCheck = [];

    $("#pantrySubmit").on("click", pantrySubmit);

    chosenRecipes.forEach((recipe) => {
        recipe.ingredients.forEach((ingredient) => {
            let found = false;

            ingredientsCheck.forEach((newIng, index) => {
                if (newIng.ingredientName == ingredient.ingredientName) {
                    const newQuantity = parseInt(newIng.quantity) + parseInt(ingredient.quantity);
                    const newPrice = newIng.price + ingredient.price;

                    ingredientsCheck.splice(index, 1, {
                        ingredientName: newIng.ingredientName,
                        quantity: newQuantity,
                        price: newPrice
                    });

                    found = true;
                } 
            });

            if (!found) {
                ingredientsCheck.push({
                    ingredientName: ingredient.ingredientName,
                    quantity: ingredient.quantity,
                    price: ingredient.price
                });
            }
        });
    });

    ingredientsCheck.forEach((ingredient) => {
        table += `
            <tr>
                <td>${ingredient.ingredientName}</td>
                <td>${ingredient.quantity}</td>
                <td>${ingredient.price}</td>
                <td><input type="number" class="ownedAmount" name="${ingredient.ingredientName}" size="2" min="0" value="0"></td>
            </tr>
        `;
    });

    $(".groceryTable tbody").append(table);
};

const showGroceryList = () => {
    console.log("Grocery List page loaded");
    // The chosen recipes acquired from the meal plan page need to be loaded when entering the pantry page. There's also a '|| []' for just in case chosenRecipes is empty.
    const groceryItems = JSON.parse(localStorage.getItem("groceryItems")) || [];
    const chosenRecipes = JSON.parse(localStorage.getItem("chosenRecipes")) || [];
    console.log(groceryItems);
    console.log(chosenRecipes);

    $("#generateBtn").on("click", generateGroceryList);

    let summaryHTML = "";

    chosenRecipes.forEach((recipe) => {
        let totalPrice = 0;
        
        recipe.ingredients.forEach((ingredient) => {
            const ingTotal = ingredient.price * ingredient.quantity;
            totalPrice += ingTotal;
        });

        summaryHTML += `
            <div class="recipeSummaryCard">
                <img src="${recipe.image}">
                <div class="recipeInfo">
                    <h4>${recipe.mealName}</h4>
                    <p><strong>Total Price:</strong> $${totalPrice.toFixed(2)}</p>
                </div>
            </div>
        `;
    });

    $(".mealSummary").html(summaryHTML);
}

$(document).ready(() => {
    setUpHamburger();

    // These are if statements meant for checking which page is currently being used by checking if that specific element is on the current webpage.
    if ($("#mealForm").length) {
        showMealPlan();
    }

    if ($("#pantryForm").length) {
        showPantry();
    }

    if ($(".groceryResults").length) {
        showGroceryList();
    }
});