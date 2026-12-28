const form = document.querySelector("#user-form");
const nameInput = document.querySelector("#name");
const roleInput = document.querySelector("#role");
const bioInput = document.querySelector("#bio");
const photoInput = document.querySelector("#photo");
const usersContainer = document.querySelector("#users");
const searchInput = document.querySelector("#search");
const countLabel = document.querySelector("#user-count");
const emptyState = document.querySelector("#empty-state");
const statusMessage = document.querySelector("#form-status");

const STORAGE_KEY = "project4-user-manager-users";

const userManager = {
  users: [],

  init: function () {
    this.loadUsers();
    // bind(this) keeps the userManager object as "this" inside the handler.
    form.addEventListener("submit", this.handleSubmit.bind(this));
    searchInput.addEventListener("input", this.handleSearch.bind(this));
    // Event delegation: one listener handles every Delete button.
    usersContainer.addEventListener("click", this.handleCardAction.bind(this));
    this.renderUi();
  },

  loadUsers: function () {
    try {
      const savedUsers = JSON.parse(localStorage.getItem(STORAGE_KEY));
      this.users = Array.isArray(savedUsers) ? savedUsers : [];
    } catch (error) {
      this.users = [];
      console.warn("Saved users could not be read:", error);
    }
  },

  saveUsers: function () {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.users));
      statusMessage.textContent = "Saved automatically on this device.";
    } catch (error) {
      statusMessage.textContent = "Could not save. Check your browser storage settings.";
    }
  },

  handleSubmit: function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    this.addUser();
  },

  addUser: function () {
    const photoUrl = photoInput.value.trim();
    try {
      const parsedUrl = new URL(photoUrl);
      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        statusMessage.textContent = "Photo URL must start with http:// or https://.";
        photoInput.focus();
        return;
      }
    } catch {
      statusMessage.textContent = "Please enter a valid photo URL.";
      photoInput.focus();
      return;
    }

    const user = {
      id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()),
      username: nameInput.value.trim(),
      role: roleInput.value.trim(),
      bio: bioInput.value.trim(),
      photo: photoUrl
    };

    if (!user.username || !user.role || !user.bio) {
      statusMessage.textContent = "Please complete every field.";
      return;
    }

    this.users.unshift(user);
    this.saveUsers();
    form.reset();
    searchInput.value = "";
    this.renderUi();
    nameInput.focus();
  },

  removeUser: function (index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.users.length) return;
    this.users.splice(index, 1);
    this.saveUsers();
    this.renderUi();
  },

  handleSearch: function () {
    this.renderUi(searchInput.value.trim().toLowerCase());
  },

  handleCardAction: function (event) {
    const button = event.target.closest("[data-action='delete']");
    if (!button) return;
    const card = button.closest("[data-user-id]");
    const index = this.users.findIndex(user => user.id === card?.dataset.userId);
    this.removeUser(index);
  },

  renderUi: function (query = searchInput.value.trim().toLowerCase()) {
    const visibleUsers = this.users.filter(user =>
      [user.username, user.role, user.bio].some(value => value.toLowerCase().includes(query))
    );

    usersContainer.replaceChildren();
    visibleUsers.forEach(user => {
      const card = document.createElement("article");
      card.className = "user-card";
      card.dataset.userId = user.id;

      const image = document.createElement("img");
      image.className = "avatar";
      image.src = user.photo;
      image.alt = user.username + " profile photo";
      image.loading = "lazy";
      image.referrerPolicy = "no-referrer";
      image.addEventListener("error", () => {
        image.src = "https://placehold.co/120x120/26364b/a7f36b?text=User";
      }, { once: true });

      const heading = document.createElement("h3");
      heading.textContent = user.username;
      const role = document.createElement("p");
      role.className = "user-role";
      role.textContent = user.role;
      const bio = document.createElement("p");
      bio.className = "user-bio";
      bio.textContent = user.bio;
      const actions = document.createElement("div");
      actions.className = "card-actions";
      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "delete-btn";
      removeButton.dataset.action = "delete";
      removeButton.textContent = "Remove user";
      actions.append(removeButton);
      card.append(image, heading, role, bio, actions);
      usersContainer.append(card);
    });

    countLabel.textContent = String(this.users.length);
    emptyState.hidden = visibleUsers.length > 0;
    if (this.users.length && !visibleUsers.length) {
      emptyState.querySelector("h3").textContent = "No matching users";
      emptyState.querySelector("p").textContent = "Try another name, role or keyword.";
    } else {
      emptyState.querySelector("h3").textContent = "No users yet";
      emptyState.querySelector("p").textContent = "Add your first profile using the form.";
    }
  }
};

userManager.init();