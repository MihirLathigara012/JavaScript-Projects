const STORAGE_KEY = "reminderCards";

const formContainer = document.querySelector("#formContainer");
const form = document.querySelector("#noteForm");
const stack = document.querySelector("#stack");
const emptyState = document.querySelector("#emptyState");
const formError = document.querySelector("#formError");
const categoryFilter = document.querySelector("#categoryFilter");

let cards = loadCards();

function loadCards() {
    try {
        const savedCards = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(savedCards) ? savedCards : [];
    } catch {
        return [];
    }
}

function saveCards() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
        return true;
    } catch {
        formError.textContent = "Could not save the reminder. Check your browser storage.";
        return false;
    }
}

function openForm() {
    formError.textContent = "";
    formContainer.hidden = false;
    form.elements.imageUrl.focus();
}

function closeForm() {
    formContainer.hidden = true;
    formError.textContent = "";
}

document.querySelector("#add-note").addEventListener("click", openForm);

document.querySelectorAll(".closeForm").forEach(button => {
    button.addEventListener("click", closeForm);
});

formContainer.addEventListener("click", event => {
    if (event.target === formContainer) closeForm();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !formContainer.hidden) closeForm();
});

form.addEventListener("submit", event => {
    event.preventDefault();

    const imageUrl = form.elements.imageUrl.value.trim();
    const fullName = form.elements.fullName.value.trim();
    const homeTown = form.elements.homeTown.value.trim();
    const purpose = form.elements.purpose.value.trim();
    const selectedCategory = form.querySelector('input[name="category"]:checked');

    if (!imageUrl || !fullName || !homeTown || !purpose || !selectedCategory) {
        formError.textContent = "Please fill in every field and choose a category.";
        return;
    }

    try {
        const url = new URL(imageUrl);
        if (url.protocol !== "http:" && url.protocol !== "https:") {
            throw new Error("Invalid image URL");
        }
    } catch {
        formError.textContent = "Enter a valid image URL starting with http:// or https://.";
        return;
    }

    const newCard = {
        id: Date.now().toString(),
        imageUrl,
        fullName,
        homeTown,
        purpose,
        category: selectedCategory.value
    };

    cards.unshift(newCard);
    if (!saveCards()) {
        cards.shift();
        return;
    }

    form.reset();
    closeForm();
    renderCards();
});

function createCard(item) {
    const card = document.createElement("article");
    card.className = "card";

    const top = document.createElement("div");
    top.className = "card-top";

    const avatar = document.createElement("img");
    avatar.className = "avatar";
    avatar.src = item.imageUrl;
    avatar.alt = item.fullName;
    avatar.loading = "lazy";
    avatar.addEventListener("error", () => {
        avatar.src = "https://placehold.co/120x120/eceae5/777?text=User";
    }, { once: true });

    const identity = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent = item.fullName;

    const category = document.createElement("span");
    category.className = "category " + item.category;
    category.textContent = item.category.replace("-", " ");

    identity.append(name, category);
    top.append(avatar, identity);

    const divider = document.createElement("div");
    divider.className = "card-divider";

    const town = document.createElement("div");
    town.className = "info";

    const townLabel = document.createElement("span");
    townLabel.textContent = "Home town";

    const townValue = document.createElement("span");
    townValue.textContent = item.homeTown;
    town.append(townLabel, townValue);

    const purpose = document.createElement("p");
    purpose.className = "purpose";
    purpose.textContent = item.purpose;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-card";
    deleteButton.dataset.id = item.id;
    deleteButton.textContent = "Delete card";

    actions.append(deleteButton);
    card.append(top, divider, town, purpose, actions);

    return card;
}

function renderCards() {
    const selectedCategory = categoryFilter.value;
    const visibleCards = cards.filter(card =>
        selectedCategory === "all" || card.category === selectedCategory
    );

    stack.replaceChildren();
    visibleCards.forEach(card => stack.append(createCard(card)));

    emptyState.hidden = visibleCards.length > 0;
    if (cards.length > 0 && visibleCards.length === 0) {
        emptyState.textContent = "No reminders in this category.";
    } else {
        emptyState.textContent = "No reminders yet. Select “New reminder” to create your first card.";
    }
}

stack.addEventListener("click", event => {
    const button = event.target.closest(".delete-card");
    if (!button) return;

    cards = cards.filter(card => card.id !== button.dataset.id);
    saveCards();
    renderCards();
});

categoryFilter.addEventListener("change", renderCards);

document.querySelector("#upBtn").addEventListener("click", () => {
    if (cards.length < 2) return;

    cards.unshift(cards.pop());
    saveCards();
    renderCards();
});

document.querySelector("#downBtn").addEventListener("click", () => {
    if (cards.length < 2) return;

    cards.push(cards.shift());
    saveCards();
    renderCards();
});

renderCards();