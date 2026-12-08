/* ============================================================
   BD_Builds - Datos estructurados de Builds y Equipos
    ============================================================ */

const BD_Builds = {

    "Sunna": {
        buildPremium: {
            wengine: { nombre: "Thoughtbop", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1491.png" },
            altWengines: [
                { nombre: "Weeping Cradle",   imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1211.png" },
                { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" }
            ],
            discSet: [
                { nombre: "Moonlight Lullaby", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitMoonlightLullaby.png" },
                { nombre: "Astral Voice",      piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitAstralVoice.png" }
            ],
            mainStats: { 6: "Regen. de Energía / ATQ", 5: "ATQ", 4: "ATQ" },
            substats: ["ATQ", "Prob. de Golpe Crítico", "Daño Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Cradle", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1211.png" },
            altWengines: [
                { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" }
            ],
            discSet: [
                { nombre: "Moonlight Lullaby", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitMoonlightLullaby.png" },
                { nombre: "Astral Voice",      piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitAstralVoice.png" }
            ],
            mainStats: { 6: "Regen. de Energía / ATQ", 5: "ATQ", 4: "ATQ" },
            substats: ["ATQ", "Prob. de Golpe Crítico", "Daño Crítico"]
        },
        equipos: [
            {
                nombre: "Equipo F2P de Sunna",
                miembros: [
                    { id: "Sunna", rol: "Auxiliar" },
                    { id: "Billy", rol: "Atacante" },
                    { id: "Anby",  rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Sumoboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole05.png" }
            },
            {
                nombre: "Equipo Anómalo de Sunna",
                miembros: [
                    { id: "Sunna",  rol: "Auxiliar" },
                    { id: "Aria",   rol: "Anomalo" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Biggest Fan", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole46.png" },
            }
        ]
    },

    "Ellen": {
        buildPremium: {
            wengine: { nombre: "Deep Sea Visitor", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1191.png" },
            altWengines: [
                { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1041.png" },
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" }
            ],
            discSet: [
                { nombre: "Polar Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitPolarMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Hielo", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Perforación"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" },
            altWengines: [
                { nombre: "Street Superstar", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_01.png" }
            ],
            discSet: [
                { nombre: "Polar Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitPolarMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Hielo", 4: "Prob. Crítico" },
            substats: ["ATQ%", "Prob. Crítico", "Daño Crítico"]
        },
        equipos: [
            {
                nombre: "Equipo Monohielo Victoria (Premium)",
                miembros: [
                    { id: "Ellen", rol: "Atacante" },
                    { id: "Lycaon", rol: "Aturdidor" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            },
            {
                nombre: "Equipo F2P de Ellen",
                miembros: [
                    { id: "Ellen", rol: "Atacante" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Penguinboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole12.png" }
            }
        ]
    },

    "Zhu Yuan": {
        buildPremium: {
            wengine: { nombre: "Riot Suppressor Mark VI", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1241.png" },
            altWengines: [
                { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1041.png" },
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" }
            ],
            discSet: [
                { nombre: "Chaotic Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitChaosMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Éter", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Chaotic Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitChaosMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Éter", 4: "Prob. Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Equipo Premium de Zhu Yuan",
                miembros: [
                    { id: "Zhu Yuan", rol: "Atacante" },
                    { id: "Dialyn", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Resonaboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole20.png" }
            },
            {
                nombre: "Equipo F2P de Zhu Yuan",
                miembros: [
                    { id: "Zhu Yuan", rol: "Atacante" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Amillion", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole13.png" }
            }
        ]
    },

    "Jane Doe": {
        buildPremium: {
            wengine: { nombre: "Sharpened Stinger", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1261.png" },
            altWengines: [
                { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
                { nombre: "Roaring Ride", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1281.png" }
            ],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFangedMetal.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño Físico / ATQ%", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [
                { nombre: "Rainforest Gourmet", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_03.png" }
            ],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFangedMetal.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "ATQ%", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Equipo Anomalía Física",
                miembros: [
                    { id: "Jane Doe", rol: "Anomalo" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" },
                    { id: "Seth", rol: "Defensor" }
                ],
                bangboo: { nombre: "Officer Cui", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole25.png" }
            },
            {
                nombre: "Equipo F2P de Jane Doe",
                miembros: [
                    { id: "Jane Doe", rol: "Anomalo" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Amillion", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole13.png" }
            }
        ]
    },

    "Ukinami Yuzuha": {
                buildPremium: {
            wengine: { nombre: "Metanukimorphosis", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1411.png" },
            altWengines: [
                { nombre: "Weeping Cradle", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1211.png" },
                { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" }
            ],
            discSet: [
                { nombre: "Freedom Blues", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Maestría de Anomalía"]
        },
        buildF2P: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" },
            altWengines: [],
            discSet: [
                { nombre: "Freedom Blues", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Maestría de Anomalía"]
        },

        equipos: [
            {
                nombre: "Equipo de Fuego de Yuzuha",
                miembros: [
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" },
                    { id: "Burnice", rol: "Anomalo" },
                    { id: "Caesar", rol: "Defensor" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole02.png" }
            },
            {
                nombre: "Equipo Anomalia fisica",
                miembros: [
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" },
                    { id: "Jane Doe", rol: "Anomalo" },
                    { id: "Alice Thymefield", rol: "Anomalo" }
                ],
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole11.png" }
            }
        ]
    },

    "Promeia": {
        buildPremium: {
            wengine: { nombre: "Frostfall Sickle", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1541.png" },
            altWengines: [
                { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" }
            ],
            discSet: [
                { nombre: "Notes From the Chained", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitNotesFromtheChained.png" },
                { nombre: "Phaethon's Melody", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSavior.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño de Hielo / ATQ%", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Notes From the Chained", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitNotesFromtheChained.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "ATQ%", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Trío Anomalía Krampus (Premium)",
                miembros: [
                    { id: "Promeia", rol: "Anomalo" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" },
                    { id: "Zhao", rol: "Defensor" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            },
            {
                nombre: "Equipo F2P de Promeia",
                miembros: [
                    { id: "Promeia", rol: "Anomalo" },
                    { id: "Lycaon", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Penguinboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole12.png" }
            }
        ]
    },

    "Zhao": {
        buildPremium: {
            wengine: { nombre: "Half-Sugar Bunny", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1341.png" },
            altWengines: [
                { nombre: "Original Transmorpher", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_07.png" }
            ],
            discSet: [
                { nombre: "Astral Voice", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitAstralVoice.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" }
            ],
            mainStats: { 6: "Vida%", 5: "Vida%", 4: "Vida%" },
            substats: ["Vida%", "Vida Plana", "Regen. de Energía"]
        },
        buildF2P: {
            wengine: { nombre: "Original Transmorpher", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_07.png" },
            altWengines: [],
            discSet: [
                { nombre: "Astral Voice", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitAstralVoice.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" }
            ],
            mainStats: { 6: "Vida%", 5: "Vida%", 4: "Vida%" },
            substats: ["Vida%", "Vida Plana"]
        },
        equipos: [
            {
                nombre: "Equipo Ye Shunguang (Premium)",
                miembros: [
                    { id: "Zhao", rol: "Defensor" },
                    { id: "Ye Shunguang", rol: "Atacante" },
                    { id: "Sunna", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sprout", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole43.png" }
            },
            {
                nombre: "Escuadrón Victoria Hielo (F2P)",
                miembros: [
                    { id: "Zhao", rol: "Defensor" },
                    { id: "Ellen", rol: "Atacante" },
                    { id: "Lycaon", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            }
        ]
    },

    "Dialyn": {
        buildPremium: {
            wengine: { nombre: "Yesterday Calls", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1481.png" },
            altWengines: [
                { nombre: "Hellfire Gears", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1101.png" },
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_06.png" }
            ],
            discSet: [
                { nombre: "King of the Summit", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitKingoftheSummit.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "Prob. Crítico" },
            substats: ["Prob. Crítico", "Impacto", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_06.png" },
            altWengines: [],
            discSet: [
                { nombre: "King of the Summit", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitKingoftheSummit.png" },
                { nombre: "Shockstar Disco", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "Impacto" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        equipos: [
            {
                nombre: "Equipo Yixuan (Ruptura)",
                miembros: [
                    { id: "Dialyn", rol: "Aturdidor" },
                    { id: "Yixuan", rol: "Ruptura" },
                    { id: "Pan Yinhu", rol: "Defensor" }
                ],
                bangboo: { nombre: "Amillion", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole13.png" }
            },
            {
                nombre: "Equipo Ye Shunguang",
                miembros: [
                    { id: "Dialyn", rol: "Aturdidor" },
                    { id: "Ye Shunguang", rol: "Atacante" },
                    { id: "Sunna", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sprout", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole43.png" }
            }
        ]
    },

    "Ye Shunguang": {
        buildPremium: {
            wengine: { nombre: "Cloudcleave Radiance", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1431.png" },
            altWengines: [
                { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1041.png" },
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" }
            ],
            discSet: [
                { nombre: "White Water Ballad", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWhiteWaterBallad.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Físico", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Perforación"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Puffer Electro", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitPufferElectro.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Físico", 4: "Prob. Crítico" },
            substats: ["Prob. Crítico", "ATQ%", "Daño Crítico"]
        },
        equipos: [
            {
                nombre: "Trío Ether Veil (Premium)",
                miembros: [
                    { id: "Ye Shunguang", rol: "Atacante" },
                    { id: "Zhao", rol: "Defensor" },
                    { id: "Sunna", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sprout", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole43.png" }
            },
            {
                nombre: "Equipo F2P de Ye Shunguang",
                miembros: [
                    { id: "Ye Shunguang", rol: "Atacante" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Amillion", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole13.png" }
            }
        ]
    },

    "Yixuan": {
        buildPremium: {
            wengine: { nombre: "Qingming Birdcage", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1371.png" },
            altWengines: [
                { nombre: "Puzzle Sphere", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_12.png" }
            ],
            discSet: [
                { nombre: "Yunkui Tales", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitYunkuiTales.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "Vida%", 5: "Vida%", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "Vida%", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Puzzle Sphere", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_12.png" },
            altWengines: [],
            discSet: [
                { nombre: "Yunkui Tales", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitYunkuiTales.png" },
                { nombre: "Branch & Blade Song", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitBranch-BladeSong.png" }
            ],
            mainStats: { 6: "Vida%", 5: "Vida%", 4: "Prob. Crítico" },
            substats: ["Vida%", "Prob. Crítico", "Daño Crítico"]
        },
        equipos: [
            {
                nombre: "Sinergia Yunkui Táctica (Premium)",
                miembros: [
                    { id: "Yixuan", rol: "Ruptura" },
                    { id: "Pan Yinhu", rol: "Defensor" },
                    { id: "Ju Fufu", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Exploreboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole06.png" }
            },
            {
                nombre: "Equipo F2P de Yixuan",
                miembros: [
                    { id: "Yixuan", rol: "Ruptura" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Amillion", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole13.png" }
            }
        ]
    },

    "Ju Fufu": {
        buildPremium: {
            wengine: { nombre: "Roaring Fur-nace", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1391.png" },
            altWengines: [
                { nombre: "Hellfire Gears", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1101.png" },
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_06.png" }
            ],
            discSet: [
                { nombre: "King of the Summit", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitKingoftheSummit.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "Impacto", 5: "ATQ%", 4: "Prob. Crítico" },
            substats: ["ATQ%", "Prob. Crítico", "Daño Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_06.png" },
            altWengines: [],
            discSet: [
                { nombre: "King of the Summit", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitKingoftheSummit.png" },
                { nombre: "Shockstar Disco", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" }
            ],
            mainStats: { 6: "Impacto", 5: "ATQ%", 4: "ATQ%" },
            substats: ["Impacto", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Éter Aturdido",
                miembros: [
                    { id: "Ju Fufu", rol: "Aturdidor" },
                    { id: "Zhu Yuan", rol: "Atacante" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Resonaboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole20.png" }
            },
            {
                nombre: "Equipo F2P de Ju Fufu",
                miembros: [
                    { id: "Ju Fufu", rol: "Aturdidor" },
                    { id: "Billy", rol: "Atacante" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sumoboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole05.png" }
            }
        ]
    },

    "Pan Yinhu": {
        buildPremium: {
            wengine: { nombre: "Tremor Trigram Vessel", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1421.png" },
            altWengines: [
                { nombre: "Spring Embrace", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_11.png" },
                { nombre: "Reel Projector", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_16.png" }
            ],
            discSet: [
                { nombre: "Astral Voice", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitAstralVoice.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" }
            ],
            mainStats: { 6: "Regen. de Energía / ATQ", 5: "ATQ", 4: "ATQ" },
            substats: ["ATQ", "Prob. de Golpe Crítico", "Daño Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Spring Embrace", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_11.png" },
            altWengines: [],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" },
                { nombre: "Astral Voice", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitAstralVoice.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ", 4: "ATQ" },
            substats: ["ATQ", "Regen. de Energía"]
        },
        equipos: [
            {
                nombre: "Obol Yunkui",
                miembros: [
                    { id: "Pan Yinhu", rol: "Defensor" },
                    { id: "Soldier 11", rol: "Atacante" },
                    { id: "Lighter", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole02.png" }
            },
            {
                nombre: "Muralla Yunkui - Alterno",
                miembros: [
                    { id: "Yixuan", rol: "Ruptura" },
                    { id: "Pan Yinhu", rol: "Defensor" },
                    { id: "Lucy", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Devilboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole14.png" }
            }
        ]
    },

    "Nangong Yu": {
        buildPremium: {
            wengine: { nombre: "Neon Fantasies", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1511.png" },
            altWengines: [
                { nombre: "The Restrained", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1141.png" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Chaotic Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitChaosMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "Daño de Éter", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1011.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Chaotic Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitChaosMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "ATQ%", 4: "ATQ%" },
            substats: ["Impacto", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Angels of Delusion - Impacto",
                miembros: [
                    { id: "Nangong Yu", rol: "Aturdidor" },
                    { id: "Aria", rol: "Anomalo" },
                    { id: "Sunna", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Resonaboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole20.png" }
            },
            {
                nombre: "Anomalía Disorder (Miyabi)",
                miembros: [
                    { id: "Nangong Yu", rol: "Aturdidor" },
                    { id: "Miyabi", rol: "Anomalo" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            }
        ]
    },

    "Aria": {
        buildPremium: {
            wengine: { nombre: "Angel in the Shell", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1501.png" },
            altWengines: [
                { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" }
            ],
            discSet: [
                { nombre: "Chaotic Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitChaosMetal.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño de Éter", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Perforación"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Freedom Blues", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" },
                { nombre: "Chaotic Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitChaosMetal.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "ATQ%", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Anomalía Física de Aria",
                miembros: [
                    { id: "Aria", rol: "Anomalo" },
                    { id: "Jane Doe", rol: "Anomalo" },
                    { id: "Seth", rol: "Defensor" }
                ],
                bangboo: { nombre: "Officer Cui", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole25.png" }
            },
            {
                nombre: "Equipo F2P de Aria",
                miembros: [
                    { id: "Aria", rol: "Anomalo" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole11.png" }
            }
        ]
    },

    "Cissia": {
        buildPremium: {
            wengine: { nombre: "Serpentine Seeker", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1521.png" },
            altWengines: [
                { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1041.png" }
            ],
            discSet: [
                { nombre: "Dawn's Bloom", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitDawnsBloom.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" }
            ],
            mainStats: { 6: "Regen. de Energía / ATQ%", 5: "Daño Eléctrico", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Regen. de Energía"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Dawn's Bloom", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitDawnsBloom.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Eléctrico", 4: "Prob. Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Operativo Metropolitano",
                miembros: [
                    { id: "Cissia", rol: "Atacante" },
                    { id: "Trigger", rol: "Aturdidor" },
                    { id: "Rina", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            },
            {
                nombre: "Equipo F2P de Cissia",
                miembros: [
                    { id: "Cissia", rol: "Atacante" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            }
        ]
    },

    "Pyrois": {
        buildPremium: {
            wengine: { nombre: "Sol Exuvia", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_Common_04.png" },
            altWengines: [
                { nombre: "Riot Suppressor Mark VI", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1241.png" }
            ],
            discSet: [
                { nombre: "The Sky Ablaze", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitTheSkyAblaze.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Éter", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Perforación"]
        },
        buildF2P: {
            wengine: { nombre: "Sol Exuvia", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_Common_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "The Sky Ablaze", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitTheSkyAblaze.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Éter", 4: "Prob. Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Equipo Premium de Pyrois",
                miembros: [
                    { id: "Pyrois", rol: "Atacante" },
                    { id: "Dialyn", rol: "Aturdidor" },
                    { id: "Sunna", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Amillion", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole13.png" }
            },
            {
                nombre: "Red Phaethon (F2P)",
                miembros: [
                    { id: "Pyrois", rol: "Atacante" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Resonaboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole20.png" }
            }
        ]
    },

    // ============================================================
// FALTANTES - BUILD GENÉRICAS POR ROL Y ATRIBUTO
// ============================================================

    "Nekomata": {
        buildPremium: {
            wengine: { nombre: "Steel Cushion", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1021.png" },
            altWengines: [
                { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1041.png" },
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" },
                { nombre: "Street Superstar", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_01.png" },
                { nombre: "Cannon Rotor", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_Common_01.png" }
            ],
            discSet: [
                { nombre: "Dawn's Bloom", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitDawnsBloom.png" },
                { nombre: "Fanged Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFangedMetal.png" }
            ],
            mainStats: { 6: "ATQ", 5: "Daño Físico / Perforación", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Daño Crítico", "Prob. Crítico", "ATQ%", "Perforación"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" },
            altWengines: [
                { nombre: "Street Superstar", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_01.png" }
            ],
            discSet: [
                { nombre: "Puffer Electro", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitPufferElectro.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ", 5: "Daño Físico / Perforación", 4: "Prob. Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Equipo F2P de Nekomata",
                miembros: [
                    { id: "Nekomata", rol: "Atacante" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Avocaboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole03.png" }
            },
            {
                nombre: "Equipo Premium de Nekomata",
                miembros: [
                    { id: "Nekomata", rol: "Atacante" },
                    { id: "Dialyn", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Bangvolver", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole23.png" }
            }
        ]
    },

    "Anby": {
        buildPremium: {
            wengine: { nombre: "The Restrained", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1141.png" },
            altWengines: [
                { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1011.png" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "ATQ%", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1011.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "ATQ%", 4: "ATQ%" },
            substats: ["Impacto", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Electro Shock",
                miembros: [
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Billy", rol: "Atacante" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            },
            {
                nombre: "Electro Apoyo",
                miembros: [
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Grace", rol: "Anomalo" },
                    { id: "Rina", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            }
        ]
    },

    "Nicole": {
        buildPremium: {
            wengine: { nombre: "The Vault", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1031.png" },
            altWengines: [
                { nombre: "Unfettered Game Ball", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_Common_02.png" }
            ],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" },
                { nombre: "Chaotic Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitChaosMetal.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Regen. de Energía", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" },
            altWengines: [],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" },
                { nombre: "Chaotic Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitChaosMetal.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Regen. de Energía"]
        },
        equipos: [
            {
                nombre: "Soporte Éter",
                miembros: [
                    { id: "Nicole", rol: "Auxiliar" },
                    { id: "Zhu Yuan", rol: "Atacante" },
                    { id: "Qingyi", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Resonaboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole20.png" }
            },
            {
                nombre: "Soporte Felino",
                miembros: [
                    { id: "Nicole", rol: "Auxiliar" },
                    { id: "Nekomata", rol: "Atacante" },
                    { id: "Pulchra", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole11.png" }
            }
        ]
    },

    "Billy": {
        buildPremium: {
            wengine: { nombre: "Starlight Engine Replica", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1081.png" },
            altWengines: [
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" }
            ],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFangedMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Físico", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFangedMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Físico", 4: "Prob. Crítico" },
            substats: ["Prob. Crítico", "ATQ%", "Daño Crítico"]
        },
        equipos: [
            {
                nombre: "Carretera de Billy",
                miembros: [
                    { id: "Billy", rol: "Atacante" },
                    { id: "Caesar", rol: "Defensor" },
                    { id: "Lucy", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole11.png" }
            },
            {
                nombre: "Duo de Éter",
                miembros: [
                    { id: "Billy", rol: "Atacante" },
                    { id: "Aria", rol: "Anomalo" },
                    { id: "Sunna", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Devilboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole14.png" }
            }
        ]
    },

    "Lycaon": {
        buildPremium: {
            wengine: { nombre: "The Restrained", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1141.png" },
            altWengines: [
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_06.png" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Polar Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitPolarMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "Daño de Hielo", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1011.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Polar Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitPolarMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "ATQ%", 4: "ATQ%" },
            substats: ["Impacto", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Victoria Hielo con Rina",
                miembros: [
                    { id: "Lycaon", rol: "Aturdidor" },
                    { id: "Ellen", rol: "Atacante" },
                    { id: "Rina", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            },
            {
                nombre: "Hielo F2P",
                miembros: [
                    { id: "Lycaon", rol: "Aturdidor" },
                    { id: "Corin", rol: "Atacante" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            }
        ]
    },

    "Rina": {
        buildPremium: {
            wengine: { nombre: "Weeping Cradle", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1211.png" },
            altWengines: [
                { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" }
            ],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Regen. de Energía", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" },
            altWengines: [],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Regen. de Energía"]
        },
        equipos: [
            {
                nombre: "Servicio Penetrante",
                miembros: [
                    { id: "Rina", rol: "Auxiliar" },
                    { id: "Grace", rol: "Anomalo" },
                    { id: "Anton", rol: "Atacante" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            },
            {
                nombre: "Escuadrón Obol",
                miembros: [
                    { id: "Rina", rol: "Auxiliar" },
                    { id: "Soldier 11", rol: "Atacante" },
                    { id: "Trigger", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole02.png" }
            }
        ]
    },

    "Corin": {
        buildPremium: {
            wengine: { nombre: "Steel Cushion", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1021.png" },
            altWengines: [
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" }
            ],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFangedMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Físico", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFangedMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Físico", 4: "Prob. Crítico" },
            substats: ["Prob. Crítico", "ATQ%", "Daño Crítico"]
        },
        equipos: [
            {
                nombre: "Limpieza Victoria",
                miembros: [
                    { id: "Corin", rol: "Atacante" },
                    { id: "Lycaon", rol: "Aturdidor" },
                    { id: "Rina", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Amillion", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole13.png" }
            },
            {
                nombre: "Equipo F2P de Corin",
                miembros: [
                    { id: "Corin", rol: "Atacante" },
                    { id: "Pulchra", rol: "Aturdidor" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            }
        ]
    },

    "Grace": {
        buildPremium: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [
                { nombre: "Rainforest Gourmet", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_03.png" }
            ],
            discSet: [
                { nombre: "Freedom Blues", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño Eléctrico", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Freedom Blues", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "ATQ%", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Industrias Eléctricas",
                miembros: [
                    { id: "Grace", rol: "Anomalo" },
                    { id: "Anton", rol: "Atacante" },
                    { id: "Koleda", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            },
            {
                nombre: "Anomalía Eléctrica",
                miembros: [
                    { id: "Grace", rol: "Anomalo" },
                    { id: "Nangong Yu", rol: "Aturdidor" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            }
        ]
    },

    "Koleda": {
        buildPremium: {
            wengine: { nombre: "Hellfire Gears", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1101.png" },
            altWengines: [
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_06.png" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Inferno Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitInfernoMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "Daño de Fuego", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1011.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Inferno Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitInfernoMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "ATQ%", 4: "ATQ%" },
            substats: ["Impacto", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Belobog Pesado",
                miembros: [
                    { id: "Koleda", rol: "Aturdidor" },
                    { id: "Grace", rol: "Anomalo" },
                    { id: "Ben", rol: "Defensor" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole02.png" }
            },
            {
                nombre: "Trio Belobog",
                miembros: [
                    { id: "Koleda", rol: "Aturdidor" },
                    { id: "Ben", rol: "Defensor" },
                    { id: "Soldier 11", rol: "Atacante" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole02.png" }
            }
        ]
    },

    "Anton": {
        buildPremium: {
            wengine: { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1041.png" },
            altWengines: [
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" }
            ],
            discSet: [
                { nombre: "Thunder Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Eléctrico", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Thunder Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Eléctrico", 4: "Prob. Crítico" },
            substats: ["Prob. Crítico", "ATQ%", "Daño Crítico"]
        },
        equipos: [
            {
                nombre: "Anton Eléctrico",
                miembros: [
                    { id: "Anton", rol: "Atacante" },
                    { id: "Yanagi", rol: "Anomalo" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            },
            {
                nombre: "Equipo F2P de Anton",
                miembros: [
                    { id: "Anton", rol: "Atacante" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            }
        ]
    },

    "Ben": {
        buildPremium: {
            wengine: { nombre: "Big Cylinder", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1121.png" },
            altWengines: [
                { nombre: "Spring Embrace", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_11.png" }
            ],
            discSet: [
                { nombre: "Soul Rock", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSoulRock.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" }
            ],
            mainStats: { 6: "DEF%", 5: "DEF%", 4: "DEF%" },
            substats: ["DEF%", "Vida%", "Regen. de Energía"]
        },
        buildF2P: {
            wengine: { nombre: "Spring Embrace", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_11.png" },
            altWengines: [],
            discSet: [
                { nombre: "Soul Rock", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSoulRock.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" }
            ],
            mainStats: { 6: "DEF%", 5: "DEF%", 4: "DEF%" },
            substats: ["DEF%", "Vida%"]
        },
        equipos: [
            {
                nombre: "Victoria Defensiva",
                miembros: [
                    { id: "Ben", rol: "Defensor" },
                    { id: "Corin", rol: "Atacante" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            },
            {
                nombre: "Belobog Híbrido",
                miembros: [
                    { id: "Ben", rol: "Defensor" },
                    { id: "Koleda", rol: "Aturdidor" },
                    { id: "Ellen", rol: "Atacante" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole02.png" }
            }
        ]
    },

    "Soukaku": {
        buildPremium: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" },
            altWengines: [
                { nombre: "Weeping Cradle", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1211.png" }
            ],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" },
                { nombre: "Polar Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitPolarMetal.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Regen. de Energía", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" },
            altWengines: [],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" },
                { nombre: "Polar Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitPolarMetal.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Regen. de Energía"]
        },
        equipos: [
            {
                nombre: "Hielo Rápido",
                miembros: [
                    { id: "Soukaku", rol: "Auxiliar" },
                    { id: "Ellen", rol: "Atacante" },
                    { id: "Anby", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            },
            {
                nombre: "Monohielo Victoria",
                miembros: [
                    { id: "Ellen", rol: "Atacante" },
                    { id: "Lycaon", rol: "Aturdidor" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            }
        ]
    },

    "Yanagi": {
        buildPremium: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [
                { nombre: "Rainforest Gourmet", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_03.png" }
            ],
            discSet: [
                { nombre: "Freedom Blues", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño Eléctrico", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Freedom Blues", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "ATQ%", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Sección 6 Eléctrica",
                miembros: [
                    { id: "Yanagi", rol: "Anomalo" },
                    { id: "Harumasa", rol: "Atacante" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            },
            {
                nombre: "Anomalía Eléctrica Disorder",
                miembros: [
                    { id: "Yanagi", rol: "Anomalo" },
                    { id: "Nangong Yu", rol: "Aturdidor" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            }
        ]
    },

    "Harumasa": {
        buildPremium: {
            wengine: { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1041.png" },
            altWengines: [
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" }
            ],
            discSet: [
                { nombre: "Thunder Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Eléctrico", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Thunder Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Eléctrico", 4: "Prob. Crítico" },
            substats: ["Prob. Crítico", "ATQ%", "Daño Crítico"]
        },
        equipos: [
            {
                nombre: "NEPS Ofensivo",
                miembros: [
                    { id: "Harumasa", rol: "Atacante" },
                    { id: "Qingyi", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            },
            {
                nombre: "Ofensiva con Aturdidor",
                miembros: [
                    { id: "Harumasa", rol: "Atacante" },
                    { id: "Qingyi", rol: "Aturdidor" },
                    { id: "Rina", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            }
        ]
    },

    "Miyabi": {
        buildPremium: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [
                { nombre: "Rainforest Gourmet", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_03.png" }
            ],
            discSet: [
                { nombre: "Polar Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitPolarMetal.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño de Hielo", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Polar Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitPolarMetal.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "ATQ%", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Cazadora del Vacío",
                miembros: [
                    { id: "Miyabi", rol: "Anomalo" },
                    { id: "Yanagi", rol: "Anomalo" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            },
            {
                nombre: "Equipo Burnice-Yuzuha",
                miembros: [
                    { id: "Miyabi", rol: "Anomalo" },
                    { id: "Burnice", rol: "Anomalo" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            }
        ]
    },

    "Qingyi": {
        buildPremium: {
            wengine: { nombre: "The Restrained", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1141.png" },
            altWengines: [
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_06.png" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "Daño Eléctrico", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1011.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "ATQ%", 4: "ATQ%" },
            substats: ["Impacto", "ATQ%"]
        },
        equipos: [
            {
                nombre: "NEPS Eléctrico",
                miembros: [
                    { id: "Qingyi", rol: "Aturdidor" },
                    { id: "Zhu Yuan", rol: "Atacante" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            },
            {
                nombre: "Nexo Eléctrico",
                miembros: [
                    { id: "Qingyi", rol: "Aturdidor" },
                    { id: "Zhu Yuan", rol: "Atacante" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            }
        ]
    },

    "Seth": {
        buildPremium: {
            wengine: { nombre: "Tusks of Fury", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1071.png" },
            altWengines: [
                { nombre: "Bunny Band", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_10.png" }
            ],
            discSet: [
                { nombre: "Soul Rock", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSoulRock.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" }
            ],
            mainStats: { 6: "DEF%", 5: "DEF%", 4: "DEF%" },
            substats: ["DEF%", "Vida%", "Regen. de Energía"]
        },
        buildF2P: {
            wengine: { nombre: "Bunny Band", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_10.png" },
            altWengines: [],
            discSet: [
                { nombre: "Soul Rock", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSoulRock.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" }
            ],
            mainStats: { 6: "DEF%", 5: "DEF%", 4: "DEF%" },
            substats: ["DEF%", "Vida%"]
        },
        equipos: [
            {
                nombre: "Escolta NEPS",
                miembros: [
                    { id: "Seth", rol: "Defensor" },
                    { id: "Jane Doe", rol: "Anomalo" },
                    { id: "Qingyi", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Officer Cui", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole25.png" }
            },
            {
                nombre: "Defensa Anómala",
                miembros: [
                    { id: "Seth", rol: "Defensor" },
                    { id: "Grace", rol: "Anomalo" },
                    { id: "Yanagi", rol: "Anomalo" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            }
        ]
    },

    "Lucy": {
        buildPremium: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" },
            altWengines: [
                { nombre: "Weeping Cradle", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1211.png" }
            ],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" },
                { nombre: "Inferno Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitInfernoMetal.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Regen. de Energía", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" },
            altWengines: [],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" },
                { nombre: "Inferno Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitInfernoMetal.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Regen. de Energía"]
        },
        equipos: [
            {
                nombre: "Hijos de Calydón",
                miembros: [
                    { id: "Lucy", rol: "Auxiliar" },
                    { id: "Burnice", rol: "Anomalo" },
                    { id: "Piper", rol: "Anomalo" }
                ],
                bangboo: { nombre: "Rocketboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole15.png" }
            },
            {
                nombre: "Equipo Lucy-Soldier",
                miembros: [
                    { id: "Lucy", rol: "Auxiliar" },
                    { id: "Soldier 11", rol: "Atacante" },
                    { id: "Lighter", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Rocketboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole15.png" }
            }
        ]
    },

    "Piper": {
        buildPremium: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [
                { nombre: "Rainforest Gourmet", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_03.png" }
            ],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFangedMetal.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño Físico", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFangedMetal.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "ATQ%", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Camionera Anómala",
                miembros: [
                    { id: "Piper", rol: "Anomalo" },
                    { id: "Burnice", rol: "Anomalo" },
                    { id: "Lucy", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole11.png" }
            },
            {
                nombre: "Piper y los Belobog",
                miembros: [
                    { id: "Piper", rol: "Anomalo" },
                    { id: "Koleda", rol: "Aturdidor" },
                    { id: "Ben", rol: "Defensor" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole02.png" }
            }
        ]
    },

    "Burnice": {
        buildPremium: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [
                { nombre: "Rainforest Gourmet", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_03.png" }
            ],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitInfernoMetal.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño de Fuego", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitInfernoMetal.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "ATQ%", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Motera Ardiente",
                miembros: [
                    { id: "Burnice", rol: "Anomalo" },
                    { id: "Piper", rol: "Anomalo" },
                    { id: "Caesar", rol: "Defensor" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole02.png" }
            },
            {
                nombre: "Fogata de Jane",
                miembros: [
                    { id: "Burnice", rol: "Anomalo" },
                    { id: "Jane Doe", rol: "Anomalo" },
                    { id: "Seth", rol: "Defensor" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole02.png" }
            }
        ]
    },

    "Caesar": {
        buildPremium: {
            wengine: { nombre: "Tusks of Fury", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1071.png" },
            altWengines: [
                { nombre: "Bunny Band", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_10.png" }
            ],
            discSet: [
                { nombre: "Soul Rock", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSoulRock.png" },
                { nombre: "Fanged Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFangedMetal.png" }
            ],
            mainStats: { 6: "DEF%", 5: "DEF%", 4: "DEF%" },
            substats: ["DEF%", "Vida%", "Regen. de Energía"]
        },
        buildF2P: {
            wengine: { nombre: "Bunny Band", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_10.png" },
            altWengines: [],
            discSet: [
                { nombre: "Soul Rock", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSoulRock.png" },
                { nombre: "Fanged Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFangedMetal.png" }
            ],
            mainStats: { 6: "DEF%", 5: "DEF%", 4: "DEF%" },
            substats: ["DEF%", "Vida%"]
        },
        equipos: [
            {
                nombre: "Reina de la Carretera",
                miembros: [
                    { id: "Caesar", rol: "Defensor" },
                    { id: "Burnice", rol: "Anomalo" },
                    { id: "Lucy", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Avocaboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole03.png" }
            },
            {
                nombre: "Carretera Dorada",
                miembros: [
                    { id: "Caesar", rol: "Defensor" },
                    { id: "Evelyn", rol: "Atacante" },
                    { id: "Astra Yao", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Avocaboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole03.png" }
            }
        ]
    },

    "Lighter": {
        buildPremium: {
            wengine: { nombre: "Hellfire Gears", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1101.png" },
            altWengines: [
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_06.png" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Inferno Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitInfernoMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "Daño de Fuego", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1011.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Inferno Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitInfernoMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "ATQ%", 4: "ATQ%" },
            substats: ["Impacto", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Campeón Calydón",
                miembros: [
                    { id: "Lighter", rol: "Aturdidor" },
                    { id: "Burnice", rol: "Anomalo" },
                    { id: "Caesar", rol: "Defensor" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole02.png" }
            },
            {
                nombre: "Lighter Hielo",
                miembros: [
                    { id: "Lighter", rol: "Aturdidor" },
                    { id: "Ellen", rol: "Atacante" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            }
        ]
    },

    "Pulchra": {
        buildPremium: {
            wengine: { nombre: "The Restrained", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1141.png" },
            altWengines: [
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_06.png" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Fanged Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFangedMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "Daño Físico", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1011.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Fanged Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFangedMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "ATQ%", 4: "ATQ%" },
            substats: ["Impacto", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Felina Aturdidora",
                miembros: [
                    { id: "Pulchra", rol: "Aturdidor" },
                    { id: "Nekomata", rol: "Atacante" },
                    { id: "Lucy", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole11.png" }
            },
            {
                nombre: "Pulchra Triunfal",
                miembros: [
                    { id: "Pulchra", rol: "Aturdidor" },
                    { id: "Piper", rol: "Anomalo" },
                    { id: "Caesar", rol: "Defensor" }
                ],
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole11.png" }
            }
        ]
    },

    "Astra Yao": {
        buildPremium: {
            wengine: { nombre: "Weeping Cradle", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1211.png" },
            altWengines: [
                { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" }
            ],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" },
                { nombre: "Chaotic Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitChaosMetal.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Regen. de Energía", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" },
            altWengines: [],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" },
                { nombre: "Chaotic Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitChaosMetal.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Regen. de Energía"]
        },
        equipos: [
            {
                nombre: "Dúo Estrellas",
                miembros: [
                    { id: "Astra Yao", rol: "Auxiliar" },
                    { id: "Evelyn", rol: "Atacante" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Resonaboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole20.png" }
            },
            {
                nombre: "Estrella Trípode",
                miembros: [
                    { id: "Astra Yao", rol: "Auxiliar" },
                    { id: "Evelyn", rol: "Atacante" },
                    { id: "Qingyi", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Resonaboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole20.png" }
            }
        ]
    },

    "Evelyn": {
        buildPremium: {
            wengine: { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1041.png" },
            altWengines: [
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" }
            ],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitInfernoMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Fuego", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitInfernoMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Fuego", 4: "Prob. Crítico" },
            substats: ["Prob. Crítico", "ATQ%", "Daño Crítico"]
        },
        equipos: [
            {
                nombre: "Dúo Lira",
                miembros: [
                    { id: "Evelyn", rol: "Atacante" },
                    { id: "Astra Yao", rol: "Auxiliar" },
                    { id: "Koleda", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole02.png" }
            }
        ]
    },

    "Soldier 11": {
        buildPremium: {
            wengine: { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1041.png" },
            altWengines: [
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" }
            ],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitInfernoMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Fuego", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitInfernoMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Fuego", 4: "Prob. Crítico" },
            substats: ["Prob. Crítico", "ATQ%", "Daño Crítico"]
        },
        equipos: [
            {
                nombre: "Fuego Obol",
                miembros: [
                    { id: "Soldier 11", rol: "Atacante" },
                    { id: "Lighter", rol: "Aturdidor" },
                    { id: "Lucy", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole02.png" }
            }
        ]
    },

    "Trigger": {
        buildPremium: {
            wengine: { nombre: "The Restrained", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1141.png" },
            altWengines: [
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_06.png" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "Daño Eléctrico", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1011.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShockstarDisco.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThunderMetal.png" }
            ],
            mainStats: { 6: "Impacto", 5: "ATQ%", 4: "ATQ%" },
            substats: ["Impacto", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Disparo Eléctrico",
                miembros: [
                    { id: "Trigger", rol: "Aturdidor" },
                    { id: "Harumasa", rol: "Atacante" },
                    { id: "Rina", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            }
        ]
    },

    "Orphie y Magus": {
        buildPremium: {
            wengine: { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1041.png" },
            altWengines: [
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" }
            ],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitInfernoMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Fuego", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitInfernoMetal.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Fuego", 4: "Prob. Crítico" },
            substats: ["Prob. Crítico", "ATQ%", "Daño Crítico"]
        },
        equipos: [
            {
                nombre: "Estrategia Táctica",
                miembros: [
                    { id: "Orphie y Magus", rol: "Atacante" },
                    { id: "Trigger", rol: "Aturdidor" },
                    { id: "Soldier 11", rol: "Atacante" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole02.png" }
            }
        ]
    },

    "Alice Thymefield": {
        buildPremium: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [
                { nombre: "Rainforest Gourmet", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_03.png" }
            ],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFangedMetal.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño Físico", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFangedMetal.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "ATQ%", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%"]
        },
        equipos: [
            {
                nombre: "Spook Shack Anómalo",
                miembros: [
                    { id: "Alice Thymefield", rol: "Anomalo" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" },
                    { id: "Promeia", rol: "Anomalo" }
                ],
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole11.png" }
            }
        ]
    },

    "Soldier 0 Anby": {
        buildPremium: {
            wengine: { nombre: "Severed Innocence", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1381.png" },
            altWengines: [
                { nombre: "Cordis Germina", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1461.png" },
                { nombre: "Marcato Desire", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_15.png" }
            ],
            discSet: [
                { nombre: "Shadow Harmony", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShadow.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 4: "Prob. Crítico / Daño Crítico", 5: "Daño Eléctrico / ATQ%", 6: "ATQ%" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Penetración", "ATQ"]
        },
        buildF2P: {
            wengine: { nombre: "Marcato Desire", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_15.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shadow Harmony", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitShadow.png" },
                { nombre: "Branch & Blade Song", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitBranch-BladeSong.png" }
            ],
            mainStats: { 4: "Prob. Crítico / Daño Crítico", 5: "Daño Eléctrico / ATQ%", 6: "ATQ%" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Penetración", "ATQ"]
        },
        equipos: [
            {
                nombre: "Réplicas",
                miembros: [
                    { id: "Soldier 0 Anby", rol: "Atacante" },
                    { id: "Trigger", rol: "Aturdidor" },
                    { id: "Orphie y Magus", rol: "Atacante" }
                ],
                bangboo: { nombre: "Mercury", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole38.png" }
            },
            {
                nombre: "Apoyo de Calydon",
                miembros: [
                    { id: "Soldier 0 Anby", rol: "Atacante" },
                    { id: "Pulchra", rol: "Aturdidor" },
                    { id: "Lucy", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Red Moccus", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole26.png" }
            }
        ]
    },

    "Hugo": {
        buildPremium: {
            wengine: { nombre: "Myriad Eclipse", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1291.png" },
            altWengines: [
                { nombre: "Heartstring Nocturne", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1321.png" },
                { nombre: "Marcato Desire", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_15.png" }
            ],
            discSet: [
                { nombre: "Hormone Punk", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitHormonePunk.png" },
                { nombre: "Polar Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitPolarMetal.png" }
            ],
            mainStats: { 4: "Daño Crítico / Prob. Crítico", 5: "Daño de Hielo / ATQ%", 6: "ATQ%" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "ATQ", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Marcato Desire", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_15.png" },
            altWengines: [],
            discSet: [
                { nombre: "Hormone Punk", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitHormonePunk.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 4: "Daño Crítico / Prob. Crítico", 5: "Daño de Hielo / ATQ%", 6: "ATQ%" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "ATQ", "Penetración"]
        },
        equipos: [
            {
                nombre: "Doble aturdidor",
                miembros: [
                    { id: "Hugo", rol: "Atacante" },
                    { id: "Lighter", rol: "Aturdidor" },
                    { id: "Lycaon", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            },
            {
                nombre: "Ráfaga de definitivas",
                miembros: [
                    { id: "Hugo", rol: "Atacante" },
                    { id: "Dialyn", rol: "Aturdidor" },
                    { id: "Lycaon", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole07.png" }
            }
        ]
    },

    "Vivian": {
        buildPremium: {
            wengine: { nombre: "Flight of Fancy", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1331.png" },
            altWengines: [
                { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" }
            ],
            discSet: [
                { nombre: "Phaethon's Melody", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSavior.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" }
            ],
            mainStats: { 4: "Competencia de Anomalía", 5: "Daño Etéreo / Ratio de Penetración / ATQ%", 6: "Maestría de Anomalía" },
            substats: ["Competencia de Anomalía", "ATQ%", "Penetración", "ATQ"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Phaethon's Melody", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSavior.png" },
                { nombre: "Chaos Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitChaosJazz.png" }
            ],
            mainStats: { 4: "Competencia de Anomalía", 5: "Daño Etéreo / Ratio de Penetración / ATQ%", 6: "Maestría de Anomalía" },
            substats: ["Competencia de Anomalía", "ATQ%", "Penetración", "ATQ"]
        },
        equipos: [
            {
                nombre: "Desorden",
                miembros: [
                    { id: "Alice Thymefield", rol: "Anomalo" },
                    { id: "Vivian", rol: "Anomalo" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Miss Esme", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole37.png" }
            },
            {
                nombre: "Florecer de Hielo",
                miembros: [
                    { id: "Promeia", rol: "Anomalo" },
                    { id: "Vivian", rol: "Anomalo" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Robin", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole31.png" }
            }
        ]
    },

    "Seed": {
        buildPremium: {
            wengine: { nombre: "Cordis Germina", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1461.png" },
            altWengines: [
                { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1041.png" },
                { nombre: "Marcato Desire", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_15.png" }
            ],
            discSet: [
                { nombre: "Dawn's Bloom", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitDawnsBloom.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 4: "Daño Crítico / Prob. Crítico", 5: "Ratio de Penetración / ATQ% / Daño Eléctrico", 6: "ATQ%" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Penetración", "ATQ"]
        },
        buildF2P: {
            wengine: { nombre: "Marcato Desire", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_15.png" },
            altWengines: [],
            discSet: [
                { nombre: "Dawn's Bloom", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitDawnsBloom.png" },
                { nombre: "Branch & Blade Song", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitBranch-BladeSong.png" }
            ],
            mainStats: { 4: "Daño Crítico / Prob. Crítico", 5: "Ratio de Penetración / ATQ% / Daño Eléctrico", 6: "ATQ%" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Penetración", "ATQ"]
        },
        equipos: [
            {
                nombre: "Doble atacante Eléctrico",
                miembros: [
                    { id: "Seed", rol: "Atacante" },
                    { id: "Cissia", rol: "Atacante" },
                    { id: "Sunna", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/h_400&q_70/images/BangbooGarageRole19.png" }
            },
            {
                nombre: "Réplicas",
                miembros: [
                    { id: "Seed", rol: "Atacante" },
                    { id: "Orphie y Magus", rol: "Atacante" },
                    { id: "Trigger", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Mercury", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole38.png" }
            }
        ]
    },

    "Lucia": {
        buildPremium: {
            wengine: { nombre: "Dreamlit Hearth", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1451.png" },
            altWengines: [
                { nombre: "Weeping Cradle", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1211.png" },
                { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" }
            ],
            discSet: [
                { nombre: "Moonlight Lullaby", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitMoonlightLullaby.png" },
                { nombre: "Yunkui Tales", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitYunkuiTales.png" }
            ],
            mainStats: { 4: "PV%", 5: "PV%", 6: "PV%" },
            substats: ["PV%", "PV", "Prob. Crítico", "Daño Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" },
            altWengines: [],
            discSet: [
                { nombre: "Moonlight Lullaby", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitMoonlightLullaby.png" },
                { nombre: "Bunny in Wonderland", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitBunnyinWonderland.png" }
            ],
            mainStats: { 4: "PV%", 5: "PV%", 6: "PV%" },
            substats: ["PV%", "PV", "Prob. Crítico", "Daño Crítico"]
        },
        equipos: [
            {
                nombre: "Ruptura de Hielo",
                miembros: [
                    { id: "Yidhari", rol: "Ruptura" },
                    { id: "Lycaon", rol: "Aturdidor" },
                    { id: "Lucia", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Miss Esme", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole37.png" }
            },
            {
                nombre: "Ruptura de Fuego",
                miembros: [
                    { id: "Banyue", rol: "Ruptura" },
                    { id: "Dialyn", rol: "Aturdidor" },
                    { id: "Lucia", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Birkblick", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole42.png" }
            }
        ]
    },

    "Manato": {
        buildPremium: {
            wengine: { nombre: "Grill O'Wisp", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1441.png" },
            altWengines: [
                { nombre: "Wrathful Vajra", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1471.png" },
                { nombre: "Qingming Birdcage", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1371.png" },
                { nombre: "Puzzle Sphere", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_12.png" }
            ],
            discSet: [
                { nombre: "Yunkui Tales", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitYunkuiTales.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 4: "Prob. Crítico / Daño Crítico", 5: "Daño de Fuego / PV%", 6: "PV%" },
            substats: ["Prob. Crítico", "Daño Crítico", "PV%", "PV", "ATQ%", "ATQ"]
        },
        buildF2P: {
            wengine: { nombre: "Grill O'Wisp", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1441.png" },
            altWengines: [
                { nombre: "Puzzle Sphere", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_12.png" }
            ],
            discSet: [
                { nombre: "Yunkui Tales", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitYunkuiTales.png" },
                { nombre: "Branch & Blade Song", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitBranch-BladeSong.png" }
            ],
            mainStats: { 4: "Prob. Crítico / Daño Crítico", 5: "Daño de Fuego / PV%", 6: "PV%" },
            substats: ["Prob. Crítico", "Daño Crítico", "PV%", "PV", "ATQ%", "ATQ"]
        },
        equipos: [
            {
                nombre: "Ruptura de Fuego",
                miembros: [
                    { id: "Manato", rol: "Ruptura" },
                    { id: "Dialyn", rol: "Aturdidor" },
                    { id: "Lucia", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Miss Esme", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole37.png" }
            },
            {
                nombre: "Ruptura accesible",
                miembros: [
                    { id: "Manato", rol: "Ruptura" },
                    { id: "Pan Yinhu", rol: "Defensor" },
                    { id: "Pulchra", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Excaliboo", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole39.png" }
            }
        ]
    },

    "Yidhari": {
        buildPremium: {
            wengine: { nombre: "Kraken's Cradle", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1051.png" },
            altWengines: [
                { nombre: "Grill O'Wisp", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1441.png" },
                { nombre: "Cauldron of Clarity", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_19.png" },
                { nombre: "Puzzle Sphere", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_12.png" }
            ],
            discSet: [
                { nombre: "Yunkui Tales", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitYunkuiTales.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 4: "Prob. Crítico / Daño Crítico", 5: "Daño de Hielo / PV%", 6: "PV%" },
            substats: ["Prob. Crítico", "Daño Crítico", "PV%", "ATQ%", "PV"]
        },
        buildF2P: {
            wengine: { nombre: "Grill O'Wisp", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1441.png" },
            altWengines: [
                { nombre: "Cauldron of Clarity", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_19.png" },
                { nombre: "Puzzle Sphere", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_12.png" }
            ],
            discSet: [
                { nombre: "Yunkui Tales", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitYunkuiTales.png" },
                { nombre: "Branch & Blade Song", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitBranch-BladeSong.png" }
            ],
            mainStats: { 4: "Prob. Crítico / Daño Crítico", 5: "Daño de Hielo / PV%", 6: "PV%" },
            substats: ["Prob. Crítico", "Daño Crítico", "PV%", "ATQ%", "PV"]
        },
        equipos: [
            {
                nombre: "Ruptura de Hielo",
                miembros: [
                    { id: "Yidhari", rol: "Ruptura" },
                    { id: "Lycaon", rol: "Aturdidor" },
                    { id: "Lucia", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Miss Esme", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole37.png" }
            },
            {
                nombre: "Ráfaga de definitivas",
                miembros: [
                    { id: "Yidhari", rol: "Ruptura" },
                    { id: "Dialyn", rol: "Aturdidor" },
                    { id: "Lucia", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Miss Esme", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole37.png" }
            }
        ]
    },

    "Banyue": {
        buildPremium: {
            wengine: { nombre: "Wrathful Vajra", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1471.png" },
            altWengines: [
                { nombre: "Cauldron of Clarity", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_19.png" },
                { nombre: "Puzzle Sphere", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_12.png" }
            ],
            discSet: [
                { nombre: "Yunkui Tales", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitYunkuiTales.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 4: "Daño Crítico / Prob. Crítico", 5: "Daño de Fuego / PV%", 6: "PV%" },
            substats: ["Prob. Crítico", "Daño Crítico", "PV%", "ATQ%", "PV"]
        },
        buildF2P: {
            wengine: { nombre: "Cauldron of Clarity", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_19.png" },
            altWengines: [
                { nombre: "Puzzle Sphere", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_12.png" }
            ],
            discSet: [
                { nombre: "Yunkui Tales", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitYunkuiTales.png" },
                { nombre: "Branch & Blade Song", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitBranch-BladeSong.png" }
            ],
            mainStats: { 4: "Daño Crítico / Prob. Crítico", 5: "Daño de Fuego / PV%", 6: "PV%" },
            substats: ["Prob. Crítico", "Daño Crítico", "PV%", "ATQ%", "PV"]
        },
        equipos: [
            {
                nombre: "Ruptura de Fuego",
                miembros: [
                    { id: "Banyue", rol: "Ruptura" },
                    { id: "Dialyn", rol: "Aturdidor" },
                    { id: "Lucia", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Birkblick", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole42.png" }
            },
            {
                nombre: "Aturdimiento desde fuera",
                miembros: [
                    { id: "Banyue", rol: "Ruptura" },
                    { id: "Ju Fufu", rol: "Aturdidor" },
                    { id: "Lucia", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Rocketboo", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole15.png" }
            }
        ]
    },

    "Starlight Billy": {
        buildPremium: {
            wengine: { nombre: "Starlight Rider Faceplate", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1531.png" },
            altWengines: [
                { nombre: "Qingming Birdcage", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1371.png" },
                { nombre: "Cauldron of Clarity", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_19.png" },
                { nombre: "Puzzle Sphere", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_12.png" }
            ],
            discSet: [
                { nombre: "Yunkui Tales", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitYunkuiTales.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 4: "Prob. Crítico / Daño Crítico", 5: "Daño Físico / PV%", 6: "PV%" },
            substats: ["Prob. Crítico", "Daño Crítico", "PV%", "PV", "ATQ"]
        },
        buildF2P: {
            wengine: { nombre: "Cauldron of Clarity", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_19.png" },
            altWengines: [
                { nombre: "Puzzle Sphere", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_12.png" }
            ],
            discSet: [
                { nombre: "Yunkui Tales", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitYunkuiTales.png" },
                { nombre: "Branch & Blade Song", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitBranch-BladeSong.png" }
            ],
            mainStats: { 4: "Prob. Crítico / Daño Crítico", 5: "Daño Físico / PV%", 6: "PV%" },
            substats: ["Prob. Crítico", "Daño Crítico", "PV%", "PV", "ATQ"]
        },
        equipos: [
            {
                nombre: "Ruptura Física",
                miembros: [
                    { id: "Starlight Billy", rol: "Ruptura" },
                    { id: "Dialyn", rol: "Aturdidor" },
                    { id: "Lucia", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Excaliboo", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole39.png" }
            },
            {
                nombre: "Ruptura con apoyo",
                miembros: [
                    { id: "Starlight Billy", rol: "Ruptura" },
                    { id: "Pulchra", rol: "Aturdidor" },
                    { id: "Pan Yinhu", rol: "Defensor" }
                ],
                bangboo: { nombre: "Excaliboo", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole39.png" }
            }
        ]
    },

    "Velina": {
        buildPremium: {
            wengine: { nombre: "Joyau Dore", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1561.png" },
            altWengines: [
                { nombre: "Flamemaker Shaker", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1171.png" },
                { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" }
            ],
            discSet: [
                { nombre: "Wuthering Salon", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWutheringSalon.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" }
            ],
            mainStats: { 4: "Competencia de Anomalía", 5: "Daño de Viento / ATQ% / Ratio de Penetración", 6: "Regen. de Energía" },
            substats: ["Competencia de Anomalía", "ATQ%", "Penetración", "ATQ"]
        },
        buildF2P: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_1151.png" },
            altWengines: [],
            discSet: [
                { nombre: "Wuthering Salon", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWutheringSalon.png" },
                { nombre: "Moonlight Lullaby", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitMoonlightLullaby.png" }
            ],
            mainStats: { 4: "Competencia de Anomalía", 5: "Daño de Viento / ATQ% / Ratio de Penetración", 6: "Regen. de Energía" },
            substats: ["Competencia de Anomalía", "ATQ%", "Penetración", "ATQ"]
        },
        equipos: [
            {
                nombre: "Triple anomalía",
                miembros: [
                    { id: "Aria", rol: "Anomalo" },
                    { id: "Velina", rol: "Anomalo" },
                    { id: "Remielle", rol: "Anomalo" }
                ],
                bangboo: { nombre: "Ariel", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole48.png" }
            },
            {
                nombre: "Vórtice Físico",
                miembros: [
                    { id: "Jane Doe", rol: "Anomalo" },
                    { id: "Velina", rol: "Anomalo" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Ultra Jake", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole47.png" }
            }
        ]
    },

    "Norma": {
        buildPremium: {
            wengine: { nombre: "Chief Sidekick", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1571.png" },
            altWengines: [
                { nombre: "Hellfire Gears", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1101.png" },
                { nombre: "Steam Oven", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_05.png" }
            ],
            discSet: [
                { nombre: "King of the Summit", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitKingoftheSummit.png" },
                { nombre: "Moonlight Lullaby", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitMoonlightLullaby.png" }
            ],
            mainStats: { 4: "Prob. Crítico", 5: "Daño de Fuego / Ratio de Penetración / ATQ%", 6: "Regen. de Energía / Impacto" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Penetración", "ATQ"]
        },
        buildF2P: {
            wengine: { nombre: "Steam Oven", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_05.png" },
            altWengines: [],
            discSet: [
                { nombre: "King of the Summit", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitKingoftheSummit.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 4: "Prob. Crítico", 5: "Daño de Fuego / Ratio de Penetración / ATQ%", 6: "Regen. de Energía / Impacto" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Penetración", "ATQ"]
        },
        equipos: [
            {
                nombre: "Ráfaga Etérea",
                miembros: [
                    { id: "Pyrois", rol: "Atacante" },
                    { id: "Norma", rol: "Aturdidor" },
                    { id: "Sunna", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Ultra Jake", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole47.png" }
            },
            {
                nombre: "Ráfaga de Fuego",
                miembros: [
                    { id: "Soldier 11", rol: "Atacante" },
                    { id: "Norma", rol: "Aturdidor" },
                    { id: "Sunna", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Ultra Jake", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole47.png" }
            }
        ]
    },

    "Remielle": {
        buildPremium: {
            wengine: { nombre: "Ode of Resurrected Wings", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1581.png" },
            altWengines: [
                { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" }
            ],
            discSet: [
                { nombre: "Feathered Fate", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFeatheredFate.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" }
            ],
            mainStats: { 4: "Competencia de Anomalía / ATQ%", 5: "ATQ%", 6: "ATQ%" },
            substats: ["ATQ%", "ATQ", "Competencia de Anomalía", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Feathered Fate", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFeatheredFate.png" },
                { nombre: "Astral Voice", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitAstralVoice.png" }
            ],
            mainStats: { 4: "Competencia de Anomalía / ATQ%", 5: "ATQ%", 6: "ATQ%" },
            substats: ["ATQ%", "ATQ", "Competencia de Anomalía", "Penetración"]
        },
        equipos: [
            {
                nombre: "Vórtice Etéreo",
                miembros: [
                    { id: "Aria", rol: "Anomalo" },
                    { id: "Velina", rol: "Anomalo" },
                    { id: "Remielle", rol: "Anomalo" }
                ],
                bangboo: { nombre: "Ariel", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole48.png" }
            },
            {
                nombre: "Vórtice de Fuego",
                miembros: [
                    { id: "Burnice", rol: "Anomalo" },
                    { id: "Velina", rol: "Anomalo" },
                    { id: "Remielle", rol: "Anomalo" }
                ],
                bangboo: { nombre: "Ariel", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole48.png" }
            }
        ]
    },

    "Sigrid": {
        buildPremium: {
            wengine: { nombre: "Knight's Extolment", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1591.png" },
            altWengines: [
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" }
            ],
            discSet: [
                { nombre: "Hormone Punk", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitHormonePunk.png" },
                { nombre: "Puffer Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitPufferElectro.png" }
            ],
            mainStats: { 4: "Daño Crítico / ATQ%", 5: "Ratio de Penetración", 6: "ATQ%" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Penetración", "ATQ"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Dawn's Bloom", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitDawnsBloom.png" },
                { nombre: "Puffer Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitPufferElectro.png" }
            ],
            mainStats: { 4: "Daño Crítico / ATQ%", 5: "Ratio de Penetración", 6: "ATQ%" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Penetración", "ATQ"]
        },
        equipos: [
            {
                nombre: "Aturdimiento de Viento",
                miembros: [
                    { id: "Sigrid", rol: "Atacante" },
                    { id: "Roxy", rol: "Aturdidor" },
                    { id: "Sunna", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Ultra Jake", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole47.png" }
            },
            {
                nombre: "Ráfaga de cadenas",
                miembros: [
                    { id: "Sigrid", rol: "Atacante" },
                    { id: "Norma", rol: "Aturdidor" },
                    { id: "Sunna", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Ultra Jake", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole47.png" }
            }
        ]
    },

    "Claret": {
        buildPremium: {
            wengine: { nombre: "Crimson Thirst", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1611.png" },
            altWengines: [
                { nombre: "Bloodmarrow Coffer", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_21.png" },
                { nombre: "Catty Luck", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_17.png" }
            ],
            discSet: [
                { nombre: "Thorned Rose", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThornedRose.png" },
                { nombre: "Puffer Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitPufferElectro.png" }
            ],
            mainStats: { 4: "Prob. Crítico", 5: "Ratio de Penetración", 6: "DEF%" },
            substats: ["Prob. Crítico", "DEF%", "Daño Crítico", "Penetración", "DEF"]
        },
        buildF2P: {
            wengine: { nombre: "Bloodmarrow Coffer", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_21.png" },
            altWengines: [
                { nombre: "Catty Luck", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_17.png" }
            ],
            discSet: [
                { nombre: "Thorned Rose", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitThornedRose.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 4: "Prob. Crítico", 5: "Ratio de Penetración", 6: "DEF%" },
            substats: ["Prob. Crítico", "DEF%", "Daño Crítico", "Penetración", "DEF"]
        },
        equipos: [
            {
                nombre: "Equipo Armero",
                miembros: [
                    { id: "Claret", rol: "Atacante" },
                    { id: "Roxy", rol: "Aturdidor" },
                    { id: "Rina", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Ultra Jake", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole47.png" }
            },
            {
                nombre: "Ráfaga de cadenas",
                miembros: [
                    { id: "Claret", rol: "Atacante" },
                    { id: "Norma", rol: "Aturdidor" },
                    { id: "Rina", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Ultra Jake", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole47.png" }
            }
        ]
    },

    "Roxy": {
        buildPremium: {
            wengine: { nombre: "Crimson Moon Casket", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1621.png" },
            altWengines: [
                { nombre: "Steam Oven", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_05.png" },
                { nombre: "Hellfire Gears", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1101.png" }
            ],
            discSet: [
                { nombre: "Astral Voice", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitAstralVoice.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" }
            ],
            mainStats: { 4: "Prob. Crítico", 5: "Ratio de Penetración / Daño de Viento / ATQ%", 6: "Regen. de Energía" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Penetración", "ATQ"]
        },
        buildF2P: {
            wengine: { nombre: "Steam Oven", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_05.png" },
            altWengines: [],
            discSet: [
                { nombre: "King of the Summit", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitKingoftheSummit.png" },
                { nombre: "Moonlight Lullaby", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitMoonlightLullaby.png" }
            ],
            mainStats: { 4: "Prob. Crítico", 5: "Ratio de Penetración / Daño de Viento / ATQ%", 6: "Regen. de Energía" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Penetración", "ATQ"]
        },
        equipos: [
            {
                nombre: "Equipo Armero",
                miembros: [
                    { id: "Claret", rol: "Atacante" },
                    { id: "Roxy", rol: "Aturdidor" },
                    { id: "Rina", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Ultra Jake", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole47.png" }
            },
            {
                nombre: "Apoyo Etéreo",
                miembros: [
                    { id: "Pyrois", rol: "Atacante" },
                    { id: "Roxy", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Booressure", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole17.png" }
            }
        ]
    },

    "Phoenix": {
        buildPremium: {
            wengine: { nombre: "Plume of Rebirth", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1641.png" },
            altWengines: [
                { nombre: "Angel in the Shell", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1501.png" },
                { nombre: "Electro-Lip Gloss", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_09.png" },
                { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" }
            ],
            discSet: [
                { nombre: "Freedom Blues", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitFreedomBlues.png" },
                { nombre: "Phaethon's Melody", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSavior.png" }
            ],
            mainStats: { 4: "Competencia de Anomalía", 5: "Daño de Fuego / Ratio de Penetración / ATQ%", 6: "Maestría de Anomalía" },
            substats: ["Competencia de Anomalía", "ATQ%", "Penetración", "ATQ"]
        },
        buildF2P: {
            wengine: { nombre: "Electro-Lip Gloss", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_09.png" },
            altWengines: [
                { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_08.png" }
            ],
            discSet: [
                { nombre: "Chaos Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitChaosJazz.png" },
                { nombre: "Phaethon's Melody", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSavior.png" }
            ],
            mainStats: { 4: "Competencia de Anomalía", 5: "Daño de Fuego / Ratio de Penetración / ATQ%", 6: "Maestría de Anomalía" },
            substats: ["Competencia de Anomalía", "ATQ%", "Penetración", "ATQ"]
        },
        equipos: [
            {
                nombre: "Vórtice y Lumiflux",
                miembros: [
                    { id: "Phoenix", rol: "Anomalo" },
                    { id: "Velina", rol: "Anomalo" },
                    { id: "Remielle", rol: "Anomalo" }
                ],
                bangboo: { nombre: "Ariel", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole48.png" }
            },
            {
                nombre: "Vórtice con apoyo",
                miembros: [
                    { id: "Phoenix", rol: "Anomalo" },
                    { id: "Velina", rol: "Anomalo" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Ultra Jake", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole47.png" }
            }
        ]
    },

    "Severian": {
        buildPremium: {
            wengine: { nombre: "Incarcerating Grip", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1631.png" },
            altWengines: [
                { nombre: "Cordis Germina", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1461.png" },
                { nombre: "Heartstring Nocturne", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1321.png" },
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" }
            ],
            discSet: [
                { nombre: "Dawn's Bloom", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitDawnsBloom.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 4: "Prob. Crítico / Daño Crítico", 5: "Daño de Viento / Ratio de Penetración / ATQ%", 6: "ATQ%" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Penetración", "ATQ"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Dawn's Bloom", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitDawnsBloom.png" },
                { nombre: "Wuthering Salon", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWutheringSalon.png" }
            ],
            mainStats: { 4: "Prob. Crítico / Daño Crítico", 5: "Daño de Viento / Ratio de Penetración / ATQ%", 6: "ATQ%" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Penetración", "ATQ"]
        },
        equipos: [
            {
                nombre: "Ataque de Viento",
                miembros: [
                    { id: "Severian", rol: "Atacante" },
                    { id: "Roxy", rol: "Aturdidor" },
                    { id: "Astra Yao", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Ultra Jake", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole47.png" }
            },
            {
                nombre: "Aturdimiento desde fuera",
                miembros: [
                    { id: "Severian", rol: "Atacante" },
                    { id: "Norma", rol: "Aturdidor" },
                    { id: "Astra Yao", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Booressure", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole17.png" }
            }
        ]
    },

    "Sunbringer": {
        buildPremium: {
            wengine: { nombre: "Dragonfire Mirage", imagen: "https://static.wikia.nocookie.net/zenless-zone-zero/images/1/1a/W-Engine_Dragonfire_Mirage.png" },
            altWengines: [
                { nombre: "Crimson Thirst", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1611.png" }
            ],
            discSet: [
                { nombre: "Monument of the Star", piezas: 4, imagen: "https://static.wikia.nocookie.net/zenless-zone-zero/images/0/05/Drive_Disc_Monument_of_the_Star_Icon.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitWoodpeckerElectro.png" }
            ],
            mainStats: { 4: "Prob. Crítico / Daño Crítico", 5: "Daño de Fuego / DEF%", 6: "DEF%" },
            substats: ["Prob. Crítico", "Daño Crítico", "DEF%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Bloodmarrow Coffer", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_21.png" },
            altWengines: [
                { nombre: "Candlelit Scheme", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_22.png" }
            ],
            discSet: [
                { nombre: "Monument of the Star", piezas: 4, imagen: "https://static.wikia.nocookie.net/zenless-zone-zero/images/0/05/Drive_Disc_Monument_of_the_Star_Icon.png" },
                { nombre: "Soul Rock", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSoulRock.png" }
            ],
            mainStats: { 4: "Prob. Crítico / Daño Crítico", 5: "Daño de Fuego / DEF%", 6: "DEF%" },
            substats: ["Prob. Crítico", "Daño Crítico", "DEF%", "Penetración"]
        },
        equipos: [
            {
                nombre: "Armero premium",
                miembros: [
                    { id: "Sunbringer", rol: "Atacante" },
                    { id: "Roxy", rol: "Aturdidor" },
                    { id: "Robin", rol: "Defensor" }
                ],
                bangboo: { nombre: "Ultra Jake", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole47.png" }
            },
            {
                nombre: "Armero sin Robin",
                miembros: [
                    { id: "Sunbringer", rol: "Atacante" },
                    { id: "Norma", rol: "Aturdidor" },
                    { id: "Rina", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Ultra Jake", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole47.png" }
            }
        ]
    },

    "Robin": {
        buildPremium: {
            wengine: { nombre: "Iridescent Starsong", imagen: "https://static.wikia.nocookie.net/zenless-zone-zero/images/4/44/W-Engine_Iridescent_Starsong_Icon.png" },
            altWengines: [
                { nombre: "Half-Sugar Bunny", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1341.png" }
            ],
            discSet: [
                { nombre: "Bunny in Wonderland", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitBunnyinWonderland.png" },
                { nombre: "Yunkui Tales", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitYunkuiTales.png" }
            ],
            mainStats: { 4: "PV% / Prob. Crítico", 5: "PV% / Daño Etéreo", 6: "PV% / Regen. de Energía" },
            substats: ["PV%", "PV", "Prob. Crítico", "Daño Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Original Transmorpher", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_A_Common_07.png" },
            altWengines: [],
            discSet: [
                { nombre: "Bunny in Wonderland", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitBunnyinWonderland.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_80x80/images/SuitSwingJazz.png" }
            ],
            mainStats: { 4: "PV% / Prob. Crítico", 5: "PV% / Daño Etéreo", 6: "PV% / Regen. de Energía" },
            substats: ["PV%", "PV", "Prob. Crítico", "Daño Crítico"]
        },
        equipos: [
            {
                nombre: "Armero premium",
                miembros: [
                    { id: "Sunbringer", rol: "Atacante" },
                    { id: "Roxy", rol: "Aturdidor" },
                    { id: "Robin", rol: "Defensor" }
                ],
                bangboo: { nombre: "Ultra Jake", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole47.png" }
            },
            {
                nombre: "Armero de Claret",
                miembros: [
                    { id: "Claret", rol: "Atacante" },
                    { id: "Roxy", rol: "Aturdidor" },
                    { id: "Robin", rol: "Defensor" }
                ],
                bangboo: { nombre: "Ultra Jake", imagen: "https://zzz.gg/_ipx/h_112&q_70/images/BangbooGarageRole47.png" }
            }
        ]
    }

};