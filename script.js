const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const pokemonContainer = document.getElementById("pokemon-container");

const allPokemons = window.pokemonData || window.pokemons || [];

const typeColors = {
    Grass: "#4ade80",
    Poison: "#a855f7",
    Fire: "#f97316",
    Water: "#38bdf8",
    Electric: "#facc15",
    Flying: "#60a5fa",
    Ghost: "#8b5cf6",
    Dragon: "#2563eb",
    Ice: "#67e8f9",
    Rock: "#a8a29e",
    Ground: "#d97706",
    Psychic: "#ec4899",
    Dark: "#475569",
    Steel: "#94a3b8",
    Fighting: "#f43f5e",
    Normal: "#9ca3af"
};

function createTypeBadge(type) {
    const background = typeColors[type] || "#e5e7eb";
    return `<span class="pokemon-type" style="background:${background}; color:#111827;">${type}</span>`;
}

function renderCards(data) {
    pokemonContainer.innerHTML = data.length
        ? data
              .map(pokemon => {
                  const typeBadges = (pokemon.types || [])
                      .map(createTypeBadge)
                      .join("");

                  return `
                    <article class="pokemon-card" onclick="showDetail(${pokemon.id})">
                        <img
                            class="pokemon-image"
                            src="${pokemon.image || `https://via.placeholder.com/480x320.png?text=${encodeURIComponent(
                                  pokemon.name
                              )}`}"
                            alt="${pokemon.name}"
                        />
                        <div class="pokemon-card-body">
                            <h2 class="pokemon-name">${pokemon.name}</h2>
                            <div class="pokemon-types">${typeBadges}</div>
                        </div>
                    </article>
                `;
              })
              .join("")
        : `<div class="empty-state">Tidak ada Pokémon yang ditemukan.</div>`;
}

function getUniqueTypes(items) {
    return Array.from(
        items.reduce((set, pokemon) => {
            (pokemon.types || []).forEach(type => set.add(type));
            return set;
        }, new Set())
    ).sort();
}

function populateTypeFilter() {
    if (!typeFilter) return;
    const types = getUniqueTypes(allPokemons);
    const options = [
        `<option value="all">All</option>`,
        ...types.map(type => `<option value="${type}">${type}</option>`)
    ];
    typeFilter.innerHTML = options.join("");
}

function applyFilters() {
    const searchQuery = searchInput.value.trim().toLowerCase();
    const selectedType = typeFilter.value;

    const filtered = allPokemons.filter(pokemon => {
        const matchesName = pokemon.name.toLowerCase().includes(searchQuery);
        const matchesType =
            selectedType === "all" || (pokemon.types || []).includes(selectedType);
        return matchesName && matchesType;
    });

    renderCards(filtered);
}

function initDetailModal() {
    if (document.getElementById("pokemon-detail-modal")) return;

    const modal = document.createElement("div");
    modal.id = "pokemon-detail-modal";
    modal.className = "pokemon-detail-modal";
    modal.innerHTML = `
        <div class="pokemon-detail-backdrop"></div>
        <div class="pokemon-detail-panel">
            <button class="pokemon-detail-close" id="detailCloseBtn">Close</button>
            <div id="detailContent"></div>
        </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector(".pokemon-detail-backdrop").addEventListener("click", closeDetail);
    modal.querySelector("#detailCloseBtn").addEventListener("click", closeDetail);
}

function closeDetail() {
    const modal = document.getElementById("pokemon-detail-modal");
    if (modal) {
        modal.classList.remove("open");
    }
}

function showDetail(id) {
    const pokemon = allPokemons.find(item => item.id === id);
    if (!pokemon) return;

    initDetailModal();

    const detailContent = document.getElementById("detailContent");
    const typeBadges = (pokemon.types || [])
        .map(createTypeBadge)
        .join(" ");

    const weaknessBadges = (pokemon.weaknesses || [])
        .map(type => `<span class="pokemon-type" style="background:#fee2e2; color:#991b1b;">${type}</span>`)
        .join(" ");

    const partnerList = (pokemon.partners || [])
        .map(partner => `<li>${partner}</li>`)
        .join("");

    const statEntries = ["hp", "atk", "def", "spatk", "spdef", "speed"];
    const maxStatValue = 160;

    const statsHtml = statEntries
        .map(key => {
            const value = pokemon.stats?.[key] || 0;
            const percent = Math.round((value / maxStatValue) * 100);
            return `
                <div class="stat-row">
                    <span class="stat-name">${key.toUpperCase()}</span>
                    <span class="stat-value">${value}</span>
                    <div class="stat-bar">
                        <div class="stat-bar-fill" style="width:${percent}%;"></div>
                    </div>
                </div>
            `;
        })
        .join("");

    detailContent.innerHTML = `
        <div class="detail-header">
            <img class="detail-image" src="${pokemon.image}" alt="${pokemon.name}" />
            <div>
                <h2>${pokemon.name}</h2>
                <div class="pokemon-types">${typeBadges}</div>
                <p class="detail-role">${pokemon.role}</p>
            </div>
        </div>
        <p class="detail-description">${pokemon.description}</p>

        <section class="detail-section">
            <h3>Stats</h3>
            ${statsHtml}
        </section>

        <section class="detail-section">
            <h3>Weakness</h3>
            <div class="detail-tags">${weaknessBadges}</div>
        </section>

        <section class="detail-section">
            <h3>Partners</h3>
            <ul class="detail-partners">${partnerList}</ul>
        </section>
    `;

    document.getElementById("pokemon-detail-modal").classList.add("open");
}

if (allPokemons.length) {
    pokemonContainer.classList.add("pokemon-grid");
    populateTypeFilter();
    renderCards(allPokemons);

    searchInput.addEventListener("input", applyFilters);
    typeFilter.addEventListener("change", applyFilters);
} else {
    pokemonContainer.innerHTML = "<p>Data Pokémon tidak tersedia.</p>";
}