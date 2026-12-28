const form = document.querySelector("#user-form");
const nameInput = document.querySelector("#name");
const roleInput = document.querySelector("#role");
const photoInput = document.querySelector("#photo");
const bioInput = document.querySelector("#bio");
const usersContainer = document.querySelector("#users");
const searchInput = document.querySelector("#search");
const userCount = document.querySelector("#user-count");
const emptyState = document.querySelector("#empty-state");
const statusMessage = document.querySelector("#form-status");

const userManager = {
    users: [],

    init: function () {
        const savedUsers = JSON.parse(localStorage.getItem("users"));

        if (Array.isArray(savedUsers)) {
            this.users = savedUsers;
        }

        form.addEventListener("submit", this.addUser.bind(this));
        searchInput.addEventListener("input", this.renderUi.bind(this));
        usersContainer.addEventListener("click", this.handleDelete.bind(this));

        this.renderUi();
    },

    addUser: function (event) {
        event.preventDefault();

        const name = nameInput.value.trim();
        const role = roleInput.value.trim();
        const photo = photoInput.value.trim();
        const bio = bioInput.value.trim();

        if (!name || !role || !photo || !bio) {
            statusMessage.textContent = "Please fill in all the fields.";
            return;
        }

        try {
            const photoUrl = new URL(photo);
            if (photoUrl.protocol !== "http:" && photoUrl.protocol !== "https:") {
                throw new Error("Invalid URL");
            }
        } catch {
            statusMessage.textContent = "Please enter a valid photo URL.";
            return;
        }

        const newUser = {
            id: Date.now().toString(),
            username: name,
            role: role,
            photo: photo,
            bio: bio
        };

        this.users.push(newUser);
        this.saveUsers();
        form.reset();
        statusMessage.textContent = "User added.";
        this.renderUi();
    },

    removeUser: function (id) {
        this.users = this.users.filter(user => user.id !== id);
        this.saveUsers();
        this.renderUi();
    },

    handleDelete: function (event) {
        const button = event.target.closest(".delete-btn");
        if (!button) return;

        this.removeUser(button.dataset.id);
    },

    saveUsers: function () {
        localStorage.setItem("users", JSON.stringify(this.users));
    },

    renderUi: function () {
        const searchText = searchInput.value.trim().toLowerCase();

        const filteredUsers = this.users.filter(user => {
            return user.username.toLowerCase().includes(searchText) ||
                user.role.toLowerCase().includes(searchText);
        });

        usersContainer.replaceChildren();

        filteredUsers.forEach(user => {
            const card = document.createElement("article");
            card.className = "user-card";

            const image = document.createElement("img");
            image.className = "avatar";
            image.src = user.photo;
            image.alt = user.username;
            image.addEventListener("error", () => {
                image.src = "https://placehold.co/120x120/26364b/a7f36b?text=User";
            }, { once: true });

            const name = document.createElement("h3");
            name.textContent = user.username;

            const role = document.createElement("p");
            role.className = "user-role";
            role.textContent = user.role;

            const bio = document.createElement("p");
            bio.className = "user-bio";
            bio.textContent = user.bio;

            const actions = document.createElement("div");
            actions.className = "card-actions";

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "delete-btn";
            deleteButton.dataset.id = user.id;
            deleteButton.textContent = "Remove";

            actions.append(deleteButton);
            card.append(image, name, role, bio, actions);
            usersContainer.append(card);
        });

        userCount.textContent = this.users.length;
        emptyState.hidden = filteredUsers.length > 0;

        if (this.users.length > 0 && filteredUsers.length === 0) {
            emptyState.querySelector("h3").textContent = "No users found";
            emptyState.querySelector("p").textContent = "Try a different search.";
        } else {
            emptyState.querySelector("h3").textContent = "No users yet";
            emptyState.querySelector("p").textContent = "Add your first profile using the form.";
        }
    }
};

userManager.init();