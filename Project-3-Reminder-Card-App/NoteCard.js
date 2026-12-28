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
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.error("Could not read saved reminders:", error);
    return [];
  }
}

function saveCards() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  } catch (error) {
    alert("Your browser could not save this reminder. Check your storage settings.");
  }
}

function openForm() {
  formError.textContent = "";
  formContainer.hidden = false;
  document.querySelector("#imageUrl").focus();
}

function closeForm() {
  formContainer.hidden = true;
  formError.textContent = "";
}

document.querySelector("#add-note").addEventListener("click", openForm);
document.querySelectorAll(".closeForm").forEach((button) => {
  button.addEventListener("click", closeForm);
});

formContainer.addEventListener("click", (event) => {
  if (event.target === formContainer) closeForm();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !formContainer.hidden) closeForm();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const imageUrl = form.elements.imageUrl.value.trim();
  const fullName = form.elements.fullName.value.trim();
  const homeTown = form.elements.homeTown.value.trim();
  const purpose = form.elements.purpose.value.trim();
  const selected = form.querySelector('input[name="category"]:checked');

  if (!imageUrl || !fullName || !homeTown || !purpose || !selected) {
    formError.textContent = "Please complete every field and choose a category.";
    return;
  }

  try {
    const parsedUrl = new URL(imageUrl);
    if (!["http:", "https:"].includes(parsedUrl.protocol)) throw new Error("Invalid URL");
  } catch {
    formError.textContent = "Please enter a valid image URL starting with http:// or https://.";
    return;
  }

  const newCard = {
    id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    imageUrl,
    fullName,
    homeTown,
    purpose,
    category: selected.value
  };

  cards.unshift(newCard);
  saveCards();
  form.reset();
  closeForm();
  renderCards();
});

function renderCards() {
  const filter = categoryFilter.value;
  const visibleCards = cards.filter((card) => filter === "all" || card.category === filter);
  stack.innerHTML = "";
  emptyState.hidden = visibleCards.length > 0;

  visibleCards.forEach((item) => {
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
    const callLink = document.createElement("a");
    callLink.className = "call-link";
    callLink.href = "tel:";
    callLink.textContent = "Call";
    callLink.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Add a phone number field if you want to call " + item.fullName + ".");
    });
    const messageLink = document.createElement("a");
    messageLink.className = "message-link";
    messageLink.href = "mailto:?subject=" + encodeURIComponent("Reminder: " + item.purpose);
    messageLink.textContent = "Message";
    actions.append(callLink, messageLink);

    card.append(top, divider, town, purpose, actions);
    stack.appendChild(card);
  });
}

categoryFilter.addEventListener("change", renderCards);

document.querySelector("#upBtn").addEventListener("click", () => {
  if (cards.length < 2) return;
  const lastCard = cards.pop();
  cards.unshift(lastCard);
  saveCards();
  renderCards();
});

document.querySelector("#downBtn").addEventListener("click", () => {
  if (cards.length < 2) return;
  const firstCard = cards.shift();
  cards.push(firstCard);
  saveCards();
  renderCards();
});

renderCards();
