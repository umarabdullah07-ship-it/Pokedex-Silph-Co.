const pokemonData = [
    {
        id: 1,
        name: "Bulbasaur",
        types: ["Grass", "Poison"],
        stats: {
            hp: 45,
            atk: 49,
            def: 49,
            spatk: 65,
            spdef: 65,
            speed: 45
        },
        ability: "Overgrow",
        description: "Bulbasaur adalah Pokémon yang mengandalkan keseimbangan antara offense dan defense. Tanaman di punggungnya menyimpan energi matahari untuk memperkuat serangan.",
        role: "Support / Tank awal game",
        weaknesses: ["Fire", "Ice", "Flying", "Psychic"],
        image: "Picture/bulbasaur.png"
    },
    {
        id: 2,
        name: "Charizard",
        types: ["Fire", "Flying"],
        stats: {
            hp: 78,
            atk: 84,
            def: 78,
            spatk: 109,
            spdef: 85,
            speed: 100
        },
        ability: "Blaze",
        description: "Charizard adalah attacker cepat dengan damage tinggi, terutama di Special Attack. Sangat berbahaya tapi punya kelemahan besar terhadap Rock-type.",
        role: "Special Attacker / Sweeper",
        weaknesses: ["Rock", "Water", "Electric"],
        image: "Picture/charizard.png"
    },
    {
        id: 3,
        name: "Blastoise",
        types: ["Water"],
        stats: {
            hp: 79,
            atk: 83,
            def: 100,
            spatk: 85,
            spdef: 105,
            speed: 78
        },
        ability: "Torrent",
        description: "Blastoise adalah tank kuat dengan defense tinggi. Cocok untuk bertahan lama dan memberikan tekanan stabil.",
        role: "Tank / Defensive Support",
        weaknesses: ["Electric", "Grass"],
        image: "Picture/blastoise.png"
    },
    {
        id: 4,
        name: "Pikachu",
        types: ["Electric"],
        stats: {
            hp: 35,
            atk: 55,
            def: 40,
            spatk: 50,
            spdef: 50,
            speed: 90
        },
        ability: "Static",
        description: "Pikachu adalah Pokémon cepat dengan serangan listrik yang efektif melawan Water dan Flying. Tapi cukup rapuh.",
        role: "Fast Attacker / Utility",
        weaknesses: ["Ground"],
        image: "Picture/pikachu.png"
    },
    {
        id: 5,
        name: "Gengar",
        types: ["Ghost", "Poison"],
        stats: {
            hp: 60,
            atk: 65,
            def: 60,
            spatk: 130,
            spdef: 75,
            speed: 110
        },
        ability: "Cursed Body",
        description: "Gengar adalah glass cannon dengan Special Attack tinggi dan kecepatan luar biasa. Cocok untuk menghabisi lawan dengan cepat.",
        role: "Special Sweeper",
        weaknesses: ["Ghost", "Dark", "Psychic"],
        image: "Picture/gengar.png"
    },
    {
        id: 6,
        name: "Dragonite",
        types: ["Dragon", "Flying"],
        stats: {
            hp: 91,
            atk: 134,
            def: 95,
            spatk: 100,
            spdef: 100,
            speed: 80
        },
        ability: "Inner Focus",
        description: "Dragonite adalah pseudo-legendary dengan stat tinggi di hampir semua aspek. Walau terlihat ramah, dia sangat kuat di battle.",
        role: "Physical Sweeper / All-rounder",
        weaknesses: ["Ice", "Rock", "Dragon", "Fairy"],
        image: "Picture/dragonite.png"
    },
    {
        id: 7,
        name: "Snorlax",
        types: ["Normal"],
        stats: {
            hp: 160,
            atk: 110,
            def: 65,
            spatk: null,
            spdef: 110,
            speed: 30
        },
        ability: "Thick Fat",
        description: "Snorlax adalah tank dengan HP besar. Sulit dikalahkan dan bisa jadi tembok tim.",
        role: "Tank / Wall",
        weaknesses: ["Fighting"],
        image: "Picture/snorlax.png"
    },
    {
        id: 8,
        name: "Eevee",
        types: ["Normal"],
        stats: {
            hp: 55,
            atk: 55,
            def: 50,
            spatk: 45,
            spdef: 65,
            speed: 55
        },
        ability: "Adaptability",
        description: "Eevee unik karena punya banyak evolusi (Eeveelutions). Fleksibel sesuai kebutuhan tim.",
        role: "Flexible / Support",
        weaknesses: ["Fighting"],
        image: "Picture/eevee.png"
    },
    {
        id: 9,
        name: "Vaporeon",
        types: ["Water"],
        stats: {
            hp: 130,
            atk: 65,
            def: 60,
            spatk: 110,
            spdef: 95,
            speed: 65
        },
        ability: "Water Absorb",
        description: "Tank spesial dengan HP besar dan sustain tinggi.",
        role: "Special Tank / Support",
        weaknesses: [],
        image: "Picture/vaporeon.png"
    },
    {
        id: 10,
        name: "Jolteon",
        types: ["Electric"],
        stats: {
            hp: 65,
            atk: 65,
            def: 60,
            spatk: 110,
            spdef: 95,
            speed: 130
        },
        ability: "Volt Absorb",
        description: "Salah satu Pokémon tercepat. Cocok untuk strike cepat.",
        role: "Fast Special Sweeper",
        weaknesses: [],
        image: "Picture/jolteon.png"
    },
    {
        id: 11,
        name: "Flareon",
        types: ["Fire"],
        stats: {
            hp: 65,
            atk: 130,
            def: 60,
            spatk: null,
            spdef: 110,
            speed: 65
        },
        ability: null,
        description: "Damage fisik tinggi tapi agak lambat.",
        role: "Physical Attacker",
        weaknesses: [],
        image: "Picture/flareon.png"
    },
    {
        id: 12,
        name: "Lucario",
        types: ["Fighting", "Steel"],
        stats: {
            hp: 70,
            atk: 110,
            def: 70,
            spatk: 115,
            spdef: null,
            speed: 90
        },
        ability: null,
        description: "Fighter dengan aura power, bisa mixed attacker.",
        role: "Mixed Sweeper",
        weaknesses: [],
        image: "Picture/lucario.png"
    },
    {
        id: 13,
        name: "Greninja",
        types: ["Water", "Dark"],
        stats: {
            hp: 72,
            atk: 95,
            def: null,
            spatk: 103,
            spdef: null,
            speed: 122
        },
        ability: "Protean",
        description: "Ninja Pokémon super cepat dengan ability unik (Protean).",
        role: "Speed Sweeper",
        weaknesses: [],
        image: "Picture/greninja.png"
    },
    {
        id: 14,
        name: "Machamp",
        types: ["Fighting"],
        stats: {
            hp: 90,
            atk: 130,
            def: 80,
            spatk: null,
            spdef: null,
            speed: 55
        },
        ability: null,
        description: "Petarung kuat dengan 4 tangan.",
        role: "Physical Attacker",
        weaknesses: [],
        image: "Picture/machamp.png"
    },
    {
        id: 15,
        name: "Alakazam",
        types: ["Psychic"],
        stats: {
            hp: 55,
            atk: null,
            def: null,
            spatk: 135,
            spdef: null,
            speed: 120
        },
        ability: null,
        description: "Glass cannon dengan kecerdasan tinggi.",
        role: "Special Sweeper",
        weaknesses: [],
        image: "Picture/alakazam.png"
    },
    {
        id: 16,
        name: "Gyarados",
        types: ["Water", "Flying"],
        stats: {
            hp: 95,
            atk: 125,
            def: null,
            spatk: null,
            spdef: null,
            speed: null
        },
        ability: null,
        description: "Agresif dan kuat secara fisik.",
        role: "Physical Sweeper",
        weaknesses: [],
        image: "Picture/gyarados.png"
    },
    {
        id: 17,
        name: "Tyranitar",
        types: ["Rock", "Dark"],
        stats: {
            hp: 100,
            atk: 134,
            def: null,
            spatk: null,
            spdef: null,
            speed: null
        },
        ability: null,
        description: "Tank + attacker kuat, summon sandstorm.",
        role: "Tank / Sweeper",
        weaknesses: [],
        image: "Picture/tyranitar.png"
    }
];

window.pokemonData = pokemonData;
