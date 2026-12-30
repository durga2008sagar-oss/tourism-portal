// ===============================================
// INCREDIBLE INDIA — INTERACTIVE JAVASCRIPT
// ===============================================

const destinationData = {
  taj: {
    name: "Taj Mahal",
    location: "AGRA, UTTAR PRADESH",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=85",
    description: "The Taj Mahal is a white-marble mausoleum commissioned by Mughal emperor Shah Jahan in memory of Mumtaz Mahal. Known for its balanced design, gardens and intricate craftsmanship, it is a UNESCO World Heritage Site.",
    nearby: ["Agra Fort", "Mehtab Bagh", "Fatehpur Sikri"],
    travel: "Agra is connected by rail, road and nearby airports. Check official monument timings, ticket details and local travel advisories before visiting."
  },
  golden: {
    name: "Golden Temple",
    location: "AMRITSAR, PUNJAB",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/94/The_Golden_Temple_of_Amrithsar_7.jpg",
    description: "The Golden Temple, also known as Harmandir Sahib, is a revered Sikh place of worship in Amritsar. Its architecture, sacred pool and community kitchen (langar) are central parts of the visitor experience.",
    nearby: ["Jallianwala Bagh", "Partition Museum", "Gobindgarh Fort"],
    travel: "Amritsar is accessible by air, rail and road. Visitors should follow the site's current guidance on head coverings, footwear, clothing and respectful conduct."
  },
  mysore: {
    name: "Mysore Palace",
    location: "MYSURU, KARNATAKA",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Mysore_Palace_Morning.jpg",
    description: "Mysore Palace is a historic royal residence associated with the Wadiyar dynasty. Its grand halls, decorative details and Indo-Saracenic architectural style make it a major landmark of Mysuru.",
    nearby: ["Chamundi Hills", "Brindavan Gardens", "St. Philomena's Church"],
    travel: "Mysuru is connected by rail and road. Check current palace visiting hours and photography rules before your visit."
  },
  varanasi: {
    name: "Varanasi",
    location: "UTTAR PRADESH",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=85",
    description: "Varanasi is a historic city on the banks of the River Ganges, known for its ghats, temples, crafts, music and long-standing cultural traditions.",
    nearby: ["Dashashwamedh Ghat", "Sarnath", "Kashi Vishwanath Temple"],
    travel: "Varanasi is connected by air, rail and road. Plan time for traffic and follow local guidance around riverfront areas and religious sites."
  },
  manali: {
    name: "Manali",
    location: "HIMACHAL PRADESH",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
    description: "Manali is a Himalayan town known for mountain scenery, river valleys, nearby villages and outdoor recreation. Conditions can change quickly in mountain regions.",
    nearby: ["Hadimba Temple", "Old Manali", "Solang Valley"],
    travel: "Manali is commonly reached by road. Check weather, road status and local advisories before travelling, especially in winter or during heavy rain."
  },
  goa: {
    name: "Goa",
    location: "WESTERN INDIA",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85",
    description: "Goa is known for its coastline, historic churches, forts, markets, regional food and a cultural blend shaped by its history.",
    nearby: ["Fort Aguada", "Old Goa churches", "Fontainhas"],
    travel: "Goa has rail, road and air connections. Check local beach safety notices and respect protected heritage locations."
  },
  kerala: {
    name: "Kerala",
    location: "SOUTH INDIA",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85",
    description: "Kerala offers green hill country, backwaters, beaches, wildlife areas and distinctive food and cultural traditions.",
    nearby: ["Munnar", "Alappuzha", "Fort Kochi"],
    travel: "Kerala is served by airports, railways and roads. Monsoon conditions can affect travel, so check forecasts and local advisories."
  },
  jaipur: {
    name: "Jaipur",
    location: "RAJASTHAN",
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=85",
    description: "Jaipur, the Pink City, is celebrated for its forts, palaces, planned historic centre, crafts and lively markets.",
    nearby: ["Amber Fort", "Hawa Mahal", "City Palace"],
    travel: "Jaipur is connected by air, rail and road. Check opening hours and entry information for individual monuments."
  },
  hampi: {
    name: "Hampi",
    location: "KARNATAKA",
    image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1200&q=85",
    description: "Hampi contains the remains of the Vijayanagara Empire, with temple complexes, historic structures and a dramatic boulder-strewn landscape.",
    nearby: ["Virupaksha Temple", "Vittala Temple complex", "Hemakuta Hill"],
    travel: "Hampi is reached through nearby towns and road connections. Wear comfortable footwear and follow visitor rules at protected monuments."
  }
};

// Mobile navigation
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// Destination search and category filtering
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const destinationCards = document.querySelectorAll(".destination-card");
const noResults = document.querySelector("#noResults");
let activeCategory = "all";

function filterDestinations() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  destinationCards.forEach(card => {
    const matchesName = card.dataset.name.toLowerCase().includes(searchTerm);
    const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
    const showCard = matchesName && matchesCategory;
    card.hidden = !showCard;
    if (showCard) visibleCount += 1;
  });

  noResults.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterDestinations);

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    filterDestinations();
  });
});

// Show selected destination details
const detailsSection = document.querySelector("#details");
const backButton = document.querySelector("#backButton");
const destinationGrid = document.querySelector("#destinationGrid");

function showDestination(id) {
  const place = destinationData[id];
  if (!place) return;

  document.querySelector("#detailTitle").textContent = place.name;
  document.querySelector("#detailLocation").textContent = place.location;
  document.querySelector("#detailDescription").textContent = place.description;
  document.querySelector("#travelInformation").textContent = place.travel;

  const detailImage = document.querySelector("#detailImage");
  detailImage.src = place.image;
  detailImage.alt = place.name;

  const nearbyList = document.querySelector("#nearbyPlaces");
  nearbyList.replaceChildren();

  place.nearby.forEach(name => {
    const item = document.createElement("li");
    item.textContent = name;
    nearbyList.appendChild(item);
  });

  detailsSection.hidden = false;
  detailsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

destinationGrid.addEventListener("click", event => {
  const button = event.target.closest(".explore-btn");
  if (!button) return;
  showDestination(button.dataset.destination);
});

backButton.addEventListener("click", () => {
  detailsSection.hidden = true;
  document.querySelector("#destinations").scrollIntoView({ behavior: "smooth", block: "start" });
});

// Automatically update the copyright year
document.querySelector("#year").textContent = new Date().getFullYear();
