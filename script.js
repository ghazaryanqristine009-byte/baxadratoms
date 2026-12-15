
const recipes = [
    {
        id: 1,
        name: "Strawberry Pancakes",
        category: "Breakfast",
        time: 20,
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=700",
        ingredients: ["Flour", "Milk", "Eggs", "Strawberries", "Sugar"],
        description: "Mix flour, milk, eggs and sugar. Cook small pancakes in a pan. Serve with fresh strawberries."
    },
    {
        id: 2,
        name: "Fresh Avocado Salad",
        category: "Lunch",
        time: 15,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
        ingredients: ["Avocado", "Tomatoes", "Cucumber", "Lemon", "Olive oil"],
        description: "Cut all vegetables, mix together and add lemon juice and olive oil."
    },
    {
        id: 3,
        name: "Italian Pasta",
        category: "Dinner",
        time: 30,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700",
        ingredients: ["Pasta", "Tomatoes", "Garlic", "Olive oil", "Parmesan"],
        description: "Cook pasta. Prepare tomato sauce with garlic and olive oil. Combine and add parmesan."
    },
    {
        id: 4,
        name: "Chocolate Cake",
        category: "Dessert",
        time: 50,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",
        ingredients: ["Flour", "Cocoa", "Eggs", "Sugar", "Butter"],
        description: "Mix all ingredients, pour into a baking pan and bake until cooked through."
    },
    {
        id: 5,
        name: "Berry Smoothie",
        category: "Breakfast",
        time: 5,
        image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=700",
        ingredients: ["Strawberries", "Blueberries", "Milk", "Banana"],
        description: "Put all ingredients in a blender and blend until smooth."
    },
    {
        id: 6,
        name: "Chicken Rice Bowl",
        category: "Dinner",
        time: 35,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700",
        ingredients: ["Chicken", "Rice", "Carrots", "Soy sauce"],
        description: "Cook rice. Prepare chicken and vegetables thoroughly, then serve together."
    }
];

let favorites = [];
let currentCategory = "All";
let showingFavorites = false;

const recipeGrid = document.getElementById("recipeGrid");

function displayRecipes(list) {
    recipeGrid.innerHTML = "";

    if (list.length === 0) {
        recipeGrid.innerHTML = "<h3>No recipes found 🍓</h3>";
        return;
    }

    list.forEach(recipe => {
        const isFavorite = favorites.includes(recipe.id);

        recipeGrid.innerHTML += `
            <div class="recipe-card">
                <img src="${escapeHTML(recipe.image)}" alt="${escapeHTML(recipe.name)}">
                <div class="recipe-info">
                    <p>${escapeHTML(recipe.category)} · ⏱ ${recipe.time} min</p>
                    <h3>${escapeHTML(recipe.name)}</h3>
                    <div class="recipe-actions">
                        <button onclick="toggleFavorite(${recipe.id})">
                            ${isFavorite ? "❤️ Saved" : "🤍 Favorite"}
                        </button>
                        <button class="view-btn"
                        onclick="openRecipe(${recipe.id})">
                            View Recipe →
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function filterCategory(category) {
    currentCategory = category;
    showingFavorites = false;
    updateRecipes();
}

function searchRecipes() {
    updateRecipes();
}

function updateRecipes() {
    const search = document.getElementById("searchInput").value.toLowerCase();

    let filtered = recipes.filter(recipe => {
        const matchesCategory =
            currentCategory === "All" ||
            recipe.category === currentCategory;

        const matchesSearch =
            recipe.name.toLowerCase().includes(search);

        const matchesFavorite =
            !showingFavorites || favorites.includes(recipe.id);

        return matchesCategory && matchesSearch && matchesFavorite;
    });

    displayRecipes(filtered);
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }
    updateRecipes();
}

function showFavorites() {
    showingFavorites = true;
    currentCategory = "All";
    document.getElementById("searchInput").value = "";
    updateRecipes();
    document.getElementById("recipes").scrollIntoView();
}

function openRecipe(id) {
    const recipe = recipes.find(item => item.id === id);

    document.getElementById("modalBody").innerHTML = `
        <img src="${escapeHTML(recipe.image)}" alt="${escapeHTML(recipe.name)}">
        <h2>${escapeHTML(recipe.name)}</h2>
        <p>⏱ ${recipe.time} minutes | ${escapeHTML(recipe.category)}</p>
        <h3>Ingredients</h3>
        <ul>
            ${recipe.ingredients.map(item => `<li>${escapeHTML(item)}</li>`).join("")}
        </ul>
        <h3>Instructions</h3>
        <p>${escapeHTML(recipe.description)}</p>
    `;

    document.getElementById("recipeModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("recipeModal").style.display = "none";
}

document.getElementById("recipeModal").addEventListener("click", function(e) {
    if (e.target === this) closeModal();
});

// ADD YOUR OWN RECIPE

document.getElementById("recipeForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const newRecipe = {
        id: Date.now(),
        name: document.getElementById("recipeName").value,
        image: document.getElementById("recipeImage").value ||
            "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700",
        category: document.getElementById("recipeCategory").value,
        time: Number(document.getElementById("recipeTime").value),
        ingredients: document.getElementById("recipeIngredients").value.split(",").map(x => x.trim()).filter(Boolean),
        description: document.getElementById("recipeDescription").value
    };

    recipes.unshift(newRecipe);

    this.reset();
    showingFavorites = false;
    currentCategory = "All";
    updateRecipes();

    document.getElementById("recipes").scrollIntoView();
    alert("Your recipe has been added successfully! 🍓");
});


// COOKING QUIZ

const questions = [
    {
        question: "1. Which ingredient makes bread rise?",
        answers: ["Salt", "Yeast", "Sugar", "Butter"],
        correct: "Yeast"
    },
    {
        question: "2. What is the main ingredient in guacamole?",
        answers: ["Tomato", "Potato", "Avocado", "Carrot"],
        correct: "Avocado"
    },
    {
        question: "3. Which country is famous for pizza?",
        answers: ["Italy", "Japan", "France", "Mexico"],
        correct: "Italy"
    },
    {
        question: "4. What do we use to make whipped cream?",
        answers: ["Milk", "Heavy cream", "Water", "Oil"],
        correct: "Heavy cream"
    },
    {
        question: "5. Which of these is a type of pasta?",
        answers: ["Sushi", "Ravioli", "Taco", "Curry"],
        correct: "Ravioli"
    }
];

let questionIndex = 0;
let score = 0;
let selectedAnswer = "";

function loadQuestion() {
    selectedAnswer = "";

    const q = questions[questionIndex];

    document.getElementById("question").textContent = q.question;
    document.getElementById("quizProgress").textContent =
        `Question ${questionIndex + 1} of ${questions.length}`;

    document.getElementById("nextBtn").disabled = true;

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    q.answers.forEach(answer => {
        const button = document.createElement("button");
        button.className = "answer-btn";
        button.textContent = answer;

        button.onclick = () => {
            selectedAnswer = answer;

            document.querySelectorAll(".answer-btn").forEach(btn => {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");
            document.getElementById("nextBtn").disabled = false;
        };

        answers.appendChild(button);
    });
}

function nextQuestion() {
    if (!selectedAnswer) return;

    if (selectedAnswer === questions[questionIndex].correct) {
        score++;
    }

    questionIndex++;

    if (questionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quizBox").style.display = "none";

    const result = document.getElementById("quizResult");
    result.style.display = "block";

    let message = "";

    if (score === 5) {
        message = "🏆 Amazing! You are a kitchen master!";
    } else if (score >= 3) {
        message = "👏 Great job! You know your food!";
    } else {
        message = "🍓 Keep learning and try again!";
    }

    result.innerHTML = `
        <h2>Your Score: ${score}/5</h2>
        <p>${message}</p>
        <button class="main-btn" onclick="restartQuiz()">
            Play Again ↻
        </button>
    `;
}

function restartQuiz() {
    questionIndex = 0;
    score = 0;

    document.getElementById("quizBox").style.display = "block";
    document.getElementById("quizResult").style.display = "none";

    loadQuestion();
}

// START WEBSITE

displayRecipes(recipes);
loadQuestion();
