const users = [
    {
        name: "Aarav Mehta",
        photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
        bio: "Frontend developer who loves building clean UI and interactive experiences."
    },
    {
        name: "Riya Sharma",
        photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600",
        bio: "UI/UX designer passionate about user-centered digital products."
    },
    {
        name: "Kabir Patel",
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
        bio: "Full-stack MERN developer and open-source contributor."
    },
    {
        name: "Ananya Verma",
        photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600",
        bio: "Content creator and social media strategist."
    },
    {
        name: "Vivaan Singh",
        photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600",
        bio: "Backend engineer specializing in Node.js and microservices."
    },
    {
        name: "Ishita Desai",
        photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600",
        bio: "Creative graphic designer with a love for branding."
    },
    {
        name: "Arjun Rao",
        photo: "https://images.unsplash.com/photo-1502767089025-6572583495b0?w=600",
        bio: "Tech entrepreneur building SaaS platforms."
    },
    {
        name: "Meera Nair",
        photo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600",
        bio: "Mobile app developer and Flutter expert."
    },
    {
        name: "Rohan Kapoor",
        photo: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=600",
        bio: "Cybersecurity analyst focused on web security."
    },
    {
        name: "Diya Joshi",
        photo: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600",
        bio: "Digital marketer with expertise in SEO and analytics."
    },
    {
        name: "Kunal Shah",
        photo: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=600",
        bio: "Data scientist exploring AI and machine learning."
    },
    {
        name: "Sneha Iyer",
        photo: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600",
        bio: "Product manager passionate about tech innovation."
    },
    {
        name: "Yash Malhotra",
        photo: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=600",
        bio: "DevOps engineer automating cloud infrastructure."
    },
    {
        name: "Pooja Gupta",
        photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600",
        bio: "Photographer capturing stories through lenses."
    },
    {
        name: "Aditya Chauhan",
        photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
        bio: "Blockchain developer exploring Web3 technologies."
    },
    {
        name: "Neha Kulkarni",
        photo: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?w=600",
        bio: "Frontend engineer focused on React performance."
    },
    {
        name: "Rahul Das",
        photo: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600",
        bio: "AI enthusiast building smart automation systems."
    },
    {
        name: "Tanya Bansal",
        photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600",
        bio: "Creative writer and storytelling strategist."
    },
    {
        name: "Siddharth Jain",
        photo: "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=600",
        bio: "Startup mentor and business consultant."
    },
    {
        name: "Kavya Reddy",
        photo: "https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?w=600",
        bio: "Software engineer building scalable web apps."
    }
];

const searchInput = document.querySelector("#searchInput");
const cardContainer = document.querySelector("#cardContainer");

function showUsers(list) {
    cardContainer.replaceChildren();

    if (list.length === 0) {
        const message = document.createElement("p");
        message.className = "no-results";
        message.textContent = "No user found";
        cardContainer.append(message);
        return;
    }

    list.forEach(user => {
        const card = document.createElement("article");
        card.className = "user-card";

        const image = document.createElement("img");
        image.src = user.photo;
        image.alt = user.name;
        image.loading = "lazy";
        image.addEventListener("error", () => {
            image.src = "https://placehold.co/120x120/e8edf4/64748b?text=User";
        }, { once: true });

        const details = document.createElement("div");
        const name = document.createElement("h2");
        name.textContent = user.name;

        const bio = document.createElement("p");
        bio.textContent = user.bio;

        details.append(name, bio);
        card.append(image, details);
        cardContainer.append(card);
    });
}

searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.trim().toLowerCase();

    const matchingUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchText)
    );

    showUsers(matchingUsers);
});

showUsers(users);
