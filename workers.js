
const workers = [
  {
    name: "Kwame Mensah",
    skill: "Electrician",
    location: "Accra",
    initials: "KM"
  },
  {
    name: "Ama Boateng",
    skill: "Designer",
    location: "Kumasi",
    initials: "AB"
  },
  {
    name: "Kofi Asare",
    skill: "Plumber",
    location: "Tema",
    initials: "KA"
  },
  {
    name: "Daniel Owusu",
    skill: "Developer",
    location: "Accra",
    initials: "DO"
  },
  {
    name: "Joseph Appiah",
    skill: "Carpenter",
    location: "Cape Coast",
    initials: "JA"
  },
  {
    name: "Akosua Addo",
    skill: "Photographer",
    location: "Accra",
    initials: "AA"
  }
];

const workerList = document.getElementById("workerList");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const categoryFilter = document.getElementById("categoryFilter");
const emptyMessage = document.getElementById("emptyMessage");

function displayWorkers(list) {
  workerList.innerHTML = "";

  emptyMessage.hidden = list.length !== 0;

  list.forEach((worker) => {
    const card = document.createElement("article");
    card.className = "worker-card";

    const avatar = document.createElement("div");
    avatar.className = "worker-avatar";
    avatar.textContent = worker.initials;

    const name = document.createElement("h3");
    name.textContent = worker.name;

    const skill = document.createElement("p");
    skill.className = "worker-role";
    skill.textContent = worker.skill;

    const location = document.createElement("p");
    location.className = "worker-location";
    location.textContent = "📍 " + worker.location;

    const button = document.createElement("button");
    button.className = "hire-button";
    button.textContent = "View details";

    button.addEventListener("click", () => {
      alert(
        "Worker: " + worker.name +
        "\nProfession: " + worker.skill +
        "\nLocation: " + worker.location +
        "\n\nThis is a sample profile. Real hiring will be connected later."
      );
    });

    card.append(avatar, name, skill, location, button);
    workerList.appendChild(card);
  });
}

function filterWorkers() {
  const search = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;

  const filtered = workers.filter((worker) => {
    const matchesSearch =
      worker.name.toLowerCase().includes(search) ||
      worker.skill.toLowerCase().includes(search) ||
      worker.location.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" || worker.skill === category;

    return matchesSearch && matchesCategory;
  });

  displayWorkers(filtered);
}

searchButton.addEventListener("click", filterWorkers);
searchInput.addEventListener("input", filterWorkers);
categoryFilter.addEventListener("change", filterWorkers);

displayWorkers(workers);
