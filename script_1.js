const users = [
  {
    id: 1,
    name: "Aarav Patel",
    bio: "Frontend developer who loves React and Tailwind CSS.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    address: "Ahmedabad, Gujarat, India"
  },
  {
    id: 2,
    name: "Priya Sharma",
    bio: "UI/UX designer passionate about creating beautiful interfaces.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    address: "Mumbai, Maharashtra, India"
  },
  {
    id: 3,
    name: "Rahul Verma",
    bio: "Full-stack developer and open-source contributor.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    address: "Bengaluru, Karnataka, India"
  },
  {
    id: 4,
    name: "Ananya Singh",
    bio: "Digital marketer with a love for content creation.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    address: "Delhi, India"
  },
  {
    id: 5,
    name: "Vikram Joshi",
    bio: "Backend engineer specializing in Node.js and databases.",
    image: "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=400",
    address: "Pune, Maharashtra, India"
  }
];

const container = document.getElementById("cardContainer");

function showUsers(arr){
        arr.forEach(function(user){
        const card = document.createElement("div");
        card.className = "card";

// Image
const img = document.createElement("img");
img.src = user.image;
img.alt = user.name;

// Blurred layer
const blurredLayer = document.createElement("div");
blurredLayer.className = "blurred-layer";

// Content container
const content = document.createElement("div");
content.className = "content";

// Heading
const h3 = document.createElement("h3");
h3.textContent = user.name;

// Paragraph
const p = document.createElement("p");
p.textContent =user.bio;

// Build the structure
content.appendChild(h3);
content.appendChild(p);

card.appendChild(img);
card.appendChild(blurredLayer);
card.appendChild(content);

// Add card to the page
container.appendChild(card);
        });
}


showUsers(users);

// search logic
input.addEventListener("input", function () {
  const value = input.value.toLowerCase().trim();

  const filtered = users.filter(user =>
    user.name.toLowerCase().includes(value)
  );

  showUsers(filtered);
});