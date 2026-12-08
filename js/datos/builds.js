/* ============================================================
   BD_Builds - Datos estructurados de Builds y Equipos
    ============================================================ */

const BD_Builds = {

    "Sunna": {
        buildPremium: {
            wengine: { nombre: "Thoughtbop", imagen: "https://tse2.mm.bing.net/th/id/OIP.amjLgo1inFvew0ANZNx5jgAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" },
            altWengines: [
                { nombre: "Weeping Cradle",   imagen: "https://mintparm.jp/zenlesszonezero/wp-content/uploads/2024/09/Weeping-Cradle.webp" },
                { nombre: "Kaboom the Cannon", imagen: "https://www.korometa.com/wp-content/uploads/2024/07/kaboom-the-cannon.png" }
            ],
            discSet: [
                { nombre: "Moonlight Lullaby", piezas: 4, imagen: "https://img.game8.co/4254751/7e0cf5cd2fbb0dc0459e3d50e50bb49a.png/show" },
                { nombre: "Astral Voice",      piezas: 2, imagen: "https://techwiser.com/wp-content/uploads/2025/06/1-25.webp" }
            ],
            mainStats: { 6: "Regen. de Energía / ATQ", 5: "ATQ", 4: "ATQ" },
            substats: ["ATQ", "Prob. de Golpe Crítico", "Daño Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Cradle", imagen: "https://mintparm.jp/zenlesszonezero/wp-content/uploads/2024/09/Weeping-Cradle.webp" },
            altWengines: [
                { nombre: "Kaboom the Cannon", imagen: "https://www.korometa.com/wp-content/uploads/2024/07/kaboom-the-cannon.png" }
            ],
            discSet: [
                { nombre: "Moonlight Lullaby", piezas: 4, imagen: "https://img.game8.co/4254751/7e0cf5cd2fbb0dc0459e3d50e50bb49a.png/show" },
                { nombre: "Astral Voice",      piezas: 2, imagen: "https://techwiser.com/wp-content/uploads/2025/06/1-25.webp" }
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
                bangboo: { nombre: "Sumoboo", imagen: "https://tse4.mm.bing.net/th/id/OIP.YzWVubEGMCCGPuP17_8EDwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" }
            },
            {
                nombre: "Equipo Anómalo de Sunna",
                miembros: [
                    { id: "Sunna",  rol: "Auxiliar" },
                    { id: "Aria",   rol: "Anomalo" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Biggest Fan", imagen: "https://static.icy-veins.com/images/zenless-zone-zero/bangboo/biggest-fan.webp" },
            }
        ]
    },

    "Ellen": {
        buildPremium: {
            wengine: { nombre: "Deep Sea Visitor", imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Deep-Sea-Visitor.webp" },
            altWengines: [
                { nombre: "The Brimstone", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-S-Rank-The-Brimstone.webp" },
                { nombre: "Starlight Engine", imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Starlight-Engine.webp" }
            ],
            discSet: [
                { nombre: "Polar Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_125x107/images/ItemSuitPolarMetal_S.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_125x107/images/ItemSuitWoodpeckerElectro_S.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Hielo", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Perforación"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Starlight-Engine.webp" },
            altWengines: [
                { nombre: "Street Superstar", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Street-Superstar.webp" }
            ],
            discSet: [
                { nombre: "Polar Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/q_70&s_125x107/images/ItemSuitPolarMetal_S.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_125x107/images/ItemSuitWoodpeckerElectro_S.png" }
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
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_02.png" }
            },
            {
                nombre: "Equipo F2P de Ellen",
                miembros: [
                    { id: "Ellen", rol: "Atacante" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Penguinboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_02.png" }
            }
        ]
    },

    "Zhu Yuan": {
        buildPremium: {
            wengine: { nombre: "Riot Suppressor Mark VI", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-S-Rank-Riot-Suppressor-Mark-VI-1.webp" },
            altWengines: [
                { nombre: "The Brimstone", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-S-Rank-The-Brimstone.webp" },
                { nombre: "Starlight Engine", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Starlight-Engine.webp" }
            ],
            discSet: [
                { nombre: "Chaotic Metal", piezas: 4, imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Chaos-Metal.webp" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_125x107/images/ItemSuitWoodpeckerElectro_S.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Éter", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Starlight-Engine.webp" },
            altWengines: [],
            discSet: [
                { nombre: "Chaotic Metal", piezas: 4, imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Chaos-Metal.webp" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/q_70&s_125x107/images/ItemSuitWoodpeckerElectro_S.png" }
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
                bangboo: { nombre: "Resonaboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_05.png" }
            },
            {
                nombre: "Equipo F2P de Zhu Yuan",
                miembros: [
                    { id: "Zhu Yuan", rol: "Atacante" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Amillion", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_01.png" }
            }
        ]
    },

    "Jane Doe": {
        buildPremium: {
            wengine: { nombre: "Sharpened Stinger", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/08/ZZZ-Asset-Icon-Portrait-Round-Agent-S-Rank-5-Star-Sharpened-Stinger-01.webp" },
            altWengines: [
                { nombre: "Weeping Gemini", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Weeping-Gemini.webp" },
                { nombre: "Roaring Ride", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Roaring-Ride.webp" }
            ],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://techwiser.com/wp-content/uploads/2025/08/Drive_Disc_Fanged_Metal_S.webp" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zenless-builds.com/wp-content/uploads/freedom-blues.webp" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño Físico / ATQ%", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Weeping-Gemini.webp" },
            altWengines: [
                { nombre: "Rainforest Gourmet", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Street-Rainforest-Gourmet.webp" }
            ],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://techwiser.com/wp-content/uploads/2025/08/Drive_Disc_Fanged_Metal_S.webp" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zenless-builds.com/wp-content/uploads/freedom-blues.webp" }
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
                bangboo: { nombre: "Officer Cui", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_08.png" }
            },
            {
                nombre: "Equipo F2P de Jane Doe",
                miembros: [
                    { id: "Jane Doe", rol: "Anomalo" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Amillion", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_01.png" }
            }
        ]
    },

    "Ukinami Yuzuha": {
                buildPremium: {
            wengine: { nombre: "Metanukimorphosis", imagen: "https://act-upload.hoyoverse.com/event-ugc-hoyowiki/2025/07/16/98205622/2a47f6fd4b15e1897adb1bdc3bfbf136_6999958053631540169.png" },
            altWengines: [
                { nombre: "Weeping Cradle", imagen: "https://zzz.gg/_ipx/q_70&s_200x200/images/Weapon_S_1211.png" },
                { nombre: "Kaboom the Cannon", imagen: "https://www.korometa.com/wp-content/uploads/2024/07/kaboom-the-cannon.png" }
            ],
            discSet: [
                { nombre: "Freedom Blues", piezas: 4, imagen: "https://wotpack.ru/wp-content/uploads/2024/07/Freedom-Blues-1.webp" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://olimg.3dmgame.com/uploads/images/raiders/2024/0702/1719898621374.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Maestría de Anomalía"]
        },
        buildF2P: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://www.korometa.com/wp-content/uploads/2024/07/kaboom-the-cannon.png" },
            altWengines: [],
            discSet: [
                { nombre: "Freedom Blues", piezas: 4, imagen: "https://wotpack.ru/wp-content/uploads/2024/07/Freedom-Blues-1.webp" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://olimg.3dmgame.com/uploads/images/raiders/2024/0702/1719898621374.png" }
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
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_03.png" }
            },
            {
                nombre: "Equipo Anomalia fisica",
                miembros: [
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" },
                    { id: "Jane Doe", rol: "Anomalo" },
                    { id: "Alice Thymefield", rol: "Anomalo" }
                ],
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_05.png" }
            }
        ]
    },

    "Promeia": {
        buildPremium: {
            wengine: { nombre: "Frostfall Sickle", imagen: "https://cdn.gachabase.net/zzz/assets/a89f378b68ac92a832dc6e07e799f1cd.png" },
            altWengines: [
                { nombre: "Weeping Gemini", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Weeping-Gemini.webp" }
            ],
            discSet: [
                { nombre: "Notes From the Chained", piezas: 4, imagen: "https://zzz.honeyhunterworld.com/img/item/33834-item_icon.webp" },
                { nombre: "Phaethon's Melody", piezas: 2, imagen: "https://tse3.mm.bing.net/th/id/OIP.QpWg0ZFp6560j-jNxVTE_wAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño de Hielo / ATQ%", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Weeping-Gemini.webp" },
            altWengines: [],
            discSet: [
                { nombre: "Notes From the Chained", piezas: 4, imagen: "https://zzz.honeyhunterworld.com/img/item/33834-item_icon.webp" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://wotpack.ru/wp-content/uploads/2024/07/Freedom-Blues-1.webp" }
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
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_02.png" }
            },
            {
                nombre: "Equipo F2P de Promeia",
                miembros: [
                    { id: "Promeia", rol: "Anomalo" },
                    { id: "Lycaon", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Penguinboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_02.png" }
            }
        ]
    },

    "Zhao": {
        buildPremium: {
            wengine: { nombre: "Half-Sugar Bunny", imagen: "https://act-upload.hoyoverse.com/event-ugc-hoyowiki/2026/01/13/98205622/aed19b317aadc31b114c01bdc0d893f8_5040453299701902872.png" },
            altWengines: [
                { nombre: "Original Transmorpher", imagen: "https://www.topuplive.com/upload/Weapon_A_Common_07.webp" }
            ],
            discSet: [
                { nombre: "Astral Voice", piezas: 4, imagen: "https://techwiser.com/wp-content/uploads/2025/06/1-25.webp" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.senpailife.com/wp-content/uploads/2023/11/ZZZ-Asset-Icon-Drive-Disc-Swing-Jazz.webp" }
            ],
            mainStats: { 6: "Vida%", 5: "Vida%", 4: "Vida%" },
            substats: ["Vida%", "Vida Plana", "Regen. de Energía"]
        },
        buildF2P: {
            wengine: { nombre: "Original Transmorpher", imagen: "https://www.topuplive.com/upload/Weapon_A_Common_07.webp" },
            altWengines: [],
            discSet: [
                { nombre: "Astral Voice", piezas: 4, imagen: "https://techwiser.com/wp-content/uploads/2025/06/1-25.webp" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.senpailife.com/wp-content/uploads/2023/11/ZZZ-Asset-Icon-Drive-Disc-Swing-Jazz.webp" }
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
                bangboo: { nombre: "Sprout", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_07.png" }
            },
            {
                nombre: "Escuadrón Victoria Hielo (F2P)",
                miembros: [
                    { id: "Zhao", rol: "Defensor" },
                    { id: "Ellen", rol: "Atacante" },
                    { id: "Lycaon", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_02.png" }
            }
        ]
    },

    "Dialyn": {
        buildPremium: {
            wengine: { nombre: "Yesterday Calls", imagen: "https://genshinlab.com/wp-content/uploads/Yesterday-Calls.webp" },
            altWengines: [
                { nombre: "Hellfire Gears", imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Hellfire-Gears.webp" },
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Precious-Fossilized-Core.webp" }
            ],
            discSet: [
                { nombre: "King of the Summit", piezas: 4, imagen: "https://zzz.honeyhunterworld.com/img/item/33242-item_icon.webp" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://wotpack.ru/wp-content/uploads/2024/07/Woodpecker-Electro.webp" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "Prob. Crítico" },
            substats: ["Prob. Crítico", "Impacto", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Precious Fossilized Core", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Precious-Fossilized-Core.webp" },
            altWengines: [],
            discSet: [
                { nombre: "King of the Summit", piezas: 4, imagen: "https://zzz.honeyhunterworld.com/img/item/33242-item_icon.webp" },
                { nombre: "Shockstar Disco", piezas: 2, imagen: "https://wotpack.ru/wp-content/uploads/2024/07/Shockstar-Disco.webp" }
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
                bangboo: { nombre: "Amillion", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_01.png" }
            },
            {
                nombre: "Equipo Ye Shunguang",
                miembros: [
                    { id: "Dialyn", rol: "Aturdidor" },
                    { id: "Ye Shunguang", rol: "Atacante" },
                    { id: "Sunna", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sprout", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_07.png" }
            }
        ]
    },

    "Ye Shunguang": {
        buildPremium: {
            wengine: { nombre: "Cloudcleave Radiance", imagen: "https://genshinlab.com/wp-content/uploads/Cloudcleave-Radiance.webp" },
            altWengines: [
                { nombre: "The Brimstone", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-S-Rank-The-Brimstone.webp" },
                { nombre: "Starlight Engine", imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Starlight-Engine.webp" }
            ],
            discSet: [
                { nombre: "White Water Ballad", piezas: 4, imagen: "https://zzz.honeyhunterworld.com/img/item/33526-item_icon.webp" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://wotpack.ru/wp-content/uploads/2024/07/Woodpecker-Electro.webp" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Físico", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Perforación"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Starlight-Engine.webp" },
            altWengines: [],
            discSet: [
                { nombre: "Puffer Electro", piezas: 4, imagen: "https://wotpack.ru/wp-content/uploads/2024/07/Puffer-Electro.webp" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://wotpack.ru/wp-content/uploads/2024/07/Woodpecker-Electro.webp" }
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
                bangboo: { nombre: "Sprout", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_07.png" }
            },
            {
                nombre: "Equipo F2P de Ye Shunguang",
                miembros: [
                    { id: "Ye Shunguang", rol: "Atacante" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Amillion", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_01.png" }
            }
        ]
    },

    "Yixuan": {
        buildPremium: {
            wengine: { nombre: "Qingming Birdcage", imagen: "https://sunderarmor.com/ZZZ/Engine/qingming_birdcage.png" },
            altWengines: [
                { nombre: "Puzzle Sphere", imagen: "https://www.u7buy.com/blog/wp-content/uploads/puzzle-sphere.webp" }
            ],
            discSet: [
                { nombre: "Yunkui Tales", piezas: 4, imagen: "https://zzz.honeyhunterworld.com/img/item/33144-item_icon.webp" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://wotpack.ru/wp-content/uploads/2024/07/Woodpecker-Electro.webp" }
            ],
            mainStats: { 6: "Vida%", 5: "Vida%", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "Vida%", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Puzzle Sphere", imagen: "https://www.u7buy.com/blog/wp-content/uploads/puzzle-sphere.webp" },
            altWengines: [],
            discSet: [
                { nombre: "Yunkui Tales", piezas: 4, imagen: "https://zzz.honeyhunterworld.com/img/item/33144-item_icon.webp" },
                { nombre: "Branch & Blade Song", piezas: 2, imagen: "https://tse1.mm.bing.net/th/id/OIP.w74A8Kfefe6vkhfKPKjkKgAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" }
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
                bangboo: { nombre: "Exploreboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_06.png" }
            },
            {
                nombre: "Equipo F2P de Yixuan",
                miembros: [
                    { id: "Yixuan", rol: "Ruptura" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Amillion", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_01.png" }
            }
        ]
    },

    "Ju Fufu": {
        buildPremium: {
            wengine: { nombre: "Roaring Fur-nace", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_20.png" },
            altWengines: [
                { nombre: "Hellfire Gears", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_04.png" },
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_05.png" }
            ],
            discSet: [
                { nombre: "King of the Summit", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_02.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Crit_01.png" }
            ],
            mainStats: { 6: "Impacto", 5: "ATQ%", 4: "Prob. Crítico" },
            substats: ["ATQ%", "Prob. Crítico", "Daño Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_05.png" },
            altWengines: [],
            discSet: [
                { nombre: "King of the Summit", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_02.png" },
                { nombre: "Shockstar Disco", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_01.png" }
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
                bangboo: { nombre: "Resonaboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_05.png" }
            },
            {
                nombre: "Equipo F2P de Ju Fufu",
                miembros: [
                    { id: "Ju Fufu", rol: "Aturdidor" },
                    { id: "Billy", rol: "Atacante" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sumoboo", imagen: "https://tse4.mm.bing.net/th/id/OIP.YzWVubEGMCCGPuP17_8EDwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" }
            }
        ]
    },

    "Pan Yinhu": {
        buildPremium: {
            wengine: { nombre: "Tremor Trigram Vessel", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_09.png" },
            altWengines: [
                { nombre: "Spring Embrace", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_11.png" },
                { nombre: "Reel Projector", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_10.png" }
            ],
            discSet: [
                { nombre: "Astral Voice", piezas: 4, imagen: "https://techwiser.com/wp-content/uploads/2025/06/1-25.webp" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Energy_01.png" }
            ],
            mainStats: { 6: "Regen. de Energía / ATQ", 5: "ATQ", 4: "ATQ" },
            substats: ["ATQ", "Prob. de Golpe Crítico", "Daño Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Spring Embrace", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_11.png" },
            altWengines: [],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Energy_01.png" },
                { nombre: "Astral Voice", piezas: 2, imagen: "https://techwiser.com/wp-content/uploads/2025/06/1-25.webp" }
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
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_03.png" }
            },
            {
                nombre: "Muralla Yunkui - Alterno",
                miembros: [
                    { id: "Yixuan", rol: "Ruptura" },
                    { id: "Pan Yinhu", rol: "Defensor" },
                    { id: "Lucy", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Devilboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_08.png" }
            }
        ]
    },

    "Nangong Yu": {
        buildPremium: {
            wengine: { nombre: "Angelic Chord", imagen: "https://placehold.co/100x100?text=W-Engine+Nangong" },
            altWengines: [
                { nombre: "The Restrained", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_06.png" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_01.png" },
                { nombre: "Chaotic Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Ether_01.png" }
            ],
            mainStats: { 6: "Impacto", 5: "Daño de Éter", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_01.png" },
                { nombre: "Chaotic Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Ether_01.png" }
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
                bangboo: { nombre: "Resonaboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_05.png" }
            },
            {
                nombre: "Anomalía Disorder (Miyabi)",
                miembros: [
                    { id: "Nangong Yu", rol: "Aturdidor" },
                    { id: "Miyabi", rol: "Anomalo" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_02.png" }
            }
        ]
    },

    "Aria": {
        buildPremium: {
            wengine: { nombre: "Vocal Synthesizer", imagen: "https://placehold.co/100x100?text=W-Engine+Aria" },
            altWengines: [
                { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_08.png" }
            ],
            discSet: [
                { nombre: "Chaotic Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Ether_01.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Anomaly_01.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño de Éter", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Perforación"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Freedom Blues", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Anomaly_01.png" },
                { nombre: "Chaotic Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Ether_01.png" }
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
                bangboo: { nombre: "Officer Cui", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_08.png" }
            },
            {
                nombre: "Equipo F2P de Aria",
                miembros: [
                    { id: "Aria", rol: "Anomalo" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_05.png" }
            }
        ]
    },

    "Cissia": {
        buildPremium: {
            wengine: { nombre: "Serpentine Seeker", imagen: "https://placehold.co/100x100?text=W-Engine+Cissia" },
            altWengines: [
                { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_01.png" }
            ],
            discSet: [
                { nombre: "Dawn's Bloom", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Energy_01.png" }
            ],
            mainStats: { 6: "Regen. de Energía / ATQ%", 5: "Daño Eléctrico", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Regen. de Energía"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_01.png" },
            altWengines: [],
            discSet: [
                { nombre: "Dawn's Bloom", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Energy_01.png" }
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
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_04.png" }
            },
            {
                nombre: "Equipo F2P de Cissia",
                miembros: [
                    { id: "Cissia", rol: "Atacante" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_04.png" }
            }
        ]
    },

    "Pyrois": {
        buildPremium: {
            wengine: { nombre: "Sol Exuvia", imagen: "https://placehold.co/100x100?text=W-Engine+Pyrois" },
            altWengines: [
                { nombre: "Riot Suppressor Mark VI", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_12.png" }
            ],
            discSet: [
                { nombre: "The Sky Ablaze", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Ether_01.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Crit_01.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Éter", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%", "Perforación"]
        },
        buildF2P: {
            wengine: { nombre: "Sol Exuvia", imagen: "https://placehold.co/100x100?text=W-Engine+Pyrois" },
            altWengines: [],
            discSet: [
                { nombre: "The Sky Ablaze", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Ether_01.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Crit_01.png" }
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
                bangboo: { nombre: "Amillion", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_01.png" }
            },
            {
                nombre: "Red Phaethon (F2P)",
                miembros: [
                    { id: "Pyrois", rol: "Atacante" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Resonaboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_05.png" }
            }
        ]
    },

    // ============================================================
// FALTANTES - BUILD GENÉRICAS POR ROL Y ATRIBUTO
// ============================================================

    "Nekomata": {
        buildPremium: {
            wengine: { nombre: "Steel Cushion", imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Steel-Cushion.webp" },
            altWengines: [
                { nombre: "The Brimstone", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-S-Rank-The-Brimstone.webp" },
                { nombre: "Starlight Engine", imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Starlight-Engine.webp" },
                { nombre: "Street Superstar", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Street-Superstar.webp" },
                { nombre: "Cannon Rotor", imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Cannon-Rotor.webp" }
            ],
            discSet: [
                { nombre: "Dawn's Bloom", piezas: 4, imagen: "https://genshinlab.com/wp-content/uploads/Dawns-Bloom.webp" },
                { nombre: "Fanged Metal", piezas: 2, imagen: "https://gamebrott.com/wp-content/uploads/2025/01/2-1.webp" }
            ],
            mainStats: { 6: "ATQ", 5: "Daño Físico / Perforación", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Daño Crítico", "Prob. Crítico", "ATQ%", "Perforación"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Starlight-Engine.webp" },
            altWengines: [
                { nombre: "Street Superstar", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Street-Superstar.webp" }
            ],
            discSet: [
                { nombre: "Puffer Electro", piezas: 4, imagen: "https://wotpack.ru/wp-content/uploads/2024/07/Puffer-Electro.webp" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.senpailife.com/wp-content/uploads/2023/11/ZZZ-Asset-Icon-Drive-Disc-Woodpecker-Electro.webp" }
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
                bangboo: { nombre: "Avocaboo", imagen: "https://th.bing.com/th/id/R.c86fc72859dac08d7afaa1d187c7279d?rik=W3URFY6Ds35S6Q&riu=http%3a%2f%2fzzz.gg%2f_ipx%2fh_400%26q_70%2fimages%2fBangbooGarageRole03.png&ehk=GPLQ86q9MVl0dmqD9Yd9pgokGeUyNhI3OYPguIkiimA%3d&risl=&pid=ImgRaw&r=0" }
            },
            {
                nombre: "Equipo Premium de Nekomata",
                miembros: [
                    { id: "Nekomata", rol: "Atacante" },
                    { id: "Dialyn", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Bangvolver", imagen: "https://upload-bbs.miyoushe.com/upload/2024/07/22/362180328/381b6eeef7652f258e9bd5e9b90bd14e_5111638132070431066.png?x-oss-process=image/resize,s_600/quality,q_80/auto-orient,0/interlace,1/format,png" }
            }
        ]
    },

    "Anby": {
        buildPremium: {
            wengine: { nombre: "The Restrained", imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/The-Restrained.webp" },
            altWengines: [
                { nombre: "Demara Battery Mark II", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Demara-Battery-Mark-II.webp" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Shockstar-Disco.webp" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Thunder-Metal.webp" }
            ],
            mainStats: { 6: "Impacto", 5: "ATQ%", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Demara-Battery-Mark-II.webp" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Shockstar-Disco.webp" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Thunder-Metal.webp" }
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
                bangboo: { nombre: "Plugboo", imagen: "https://gd-hbimg.huaban.com/50dd1ba53ecc76131532212600c5dc57f4ad370e21b0b-KJo8xd_fw658webp" }
            },
            {
                nombre: "Electro Apoyo",
                miembros: [
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Grace", rol: "Anomalo" },
                    { id: "Rina", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://gd-hbimg.huaban.com/50dd1ba53ecc76131532212600c5dc57f4ad370e21b0b-KJo8xd_fw658webp" }
            }
        ]
    },

    "Nicole": {
        buildPremium: {
            wengine: { nombre: "The vault", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-The-Vault.webp" },
            altWengines: [
                { nombre: "Unfettered Game Ball", imagen: "https://zzz.senpailife.com/wp-content/uploads/2024/07/ZZZ-Asset-Splash-Artwork-WEngine-A-Rank-Game-Start.webp" }
            ],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.senpailife.com/wp-content/uploads/2023/11/ZZZ-Asset-Icon-Drive-Disc-Swing-Jazz.webp" },
                { nombre: "Chaotic Metal", piezas: 2, imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Chaos-Metal.webp" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Regen. de Energía", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://www.korometa.com/wp-content/uploads/2024/07/kaboom-the-cannon.png" },
            altWengines: [],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.senpailife.com/wp-content/uploads/2023/11/ZZZ-Asset-Icon-Drive-Disc-Swing-Jazz.webp" },
                { nombre: "Chaotic Metal", piezas: 2, imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Chaos-Metal.webp" }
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
                bangboo: { nombre: "Resonaboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_05.png" }
            },
            {
                nombre: "Soporte Felino",
                miembros: [
                    { id: "Nicole", rol: "Auxiliar" },
                    { id: "Nekomata", rol: "Atacante" },
                    { id: "Pulchra", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_05.png" }
            }
        ]
    },

    "Billy": {
        buildPremium: {
            wengine: { nombre: "Starlight Engine Replica", imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Starlight-Engine-Replica.webp" },
            altWengines: [
                { nombre: "Starlight Engine", imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Starlight-Engine.webp" }
            ],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://wotpack.ru/wp-content/uploads/2024/07/Disk-Drive-Fanged-Metal-1.webp" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Woodpecker-Electro.webp" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Físico", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Starlight-Engine.webp" },
            altWengines: [],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://wotpack.ru/wp-content/uploads/2024/07/Disk-Drive-Fanged-Metal-1.webp" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zenlesslab.com/wp-content/uploads/2024/01/Woodpecker-Electro.webp" }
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
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_05.png" }
            },
            {
                nombre: "Duo de Éter",
                miembros: [
                    { id: "Billy", rol: "Atacante" },
                    { id: "Aria", rol: "Anomalo" },
                    { id: "Sunna", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Devilboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_08.png" }
            }
        ]
    },

    "Lycaon": {
        buildPremium: {
            wengine: { nombre: "The Restrained", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_06.png" },
            altWengines: [
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_05.png" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_01.png" },
                { nombre: "Polar Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Ice_01.png" }
            ],
            mainStats: { 6: "Impacto", 5: "Daño de Hielo", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_01.png" },
                { nombre: "Polar Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Ice_01.png" }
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
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_02.png" }
            },
            {
                nombre: "Hielo F2P",
                miembros: [
                    { id: "Lycaon", rol: "Aturdidor" },
                    { id: "Corin", rol: "Atacante" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_02.png" }
            }
        ]
    },

    "Rina": {
        buildPremium: {
            wengine: { nombre: "Weeping Cradle", imagen: "https://mintparm.jp/zenlesszonezero/wp-content/uploads/2024/09/Weeping-Cradle.webp" },
            altWengines: [
                { nombre: "Kaboom the Cannon", imagen: "https://www.korometa.com/wp-content/uploads/2024/07/kaboom-the-cannon.png" }
            ],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Energy_01.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Regen. de Energía", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://www.korometa.com/wp-content/uploads/2024/07/kaboom-the-cannon.png" },
            altWengines: [],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Energy_01.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" }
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
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_04.png" }
            },
            {
                nombre: "Escuadrón Obol",
                miembros: [
                    { id: "Rina", rol: "Auxiliar" },
                    { id: "Soldier 11", rol: "Atacante" },
                    { id: "Trigger", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_03.png" }
            }
        ]
    },

    "Corin": {
        buildPremium: {
            wengine: { nombre: "Steel Cushion", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_02.png" },
            altWengines: [
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_01.png" }
            ],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Physical_01.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Crit_01.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Físico", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_01.png" },
            altWengines: [],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Physical_01.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Crit_01.png" }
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
                bangboo: { nombre: "Amillion", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_01.png" }
            },
            {
                nombre: "Equipo F2P de Corin",
                miembros: [
                    { id: "Corin", rol: "Atacante" },
                    { id: "Pulchra", rol: "Aturdidor" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_02.png" }
            }
        ]
    },

    "Grace": {
        buildPremium: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_08.png" },
            altWengines: [
                { nombre: "Rainforest Gourmet", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_10.png" }
            ],
            discSet: [
                { nombre: "Freedom Blues", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Anomaly_01.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño Eléctrico", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Freedom Blues", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Anomaly_01.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" }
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
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_04.png" }
            },
            {
                nombre: "Anomalía Eléctrica",
                miembros: [
                    { id: "Grace", rol: "Anomalo" },
                    { id: "Nangong Yu", rol: "Aturdidor" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_02.png" }
            }
        ]
    },

    "Koleda": {
        buildPremium: {
            wengine: { nombre: "Hellfire Gears", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_04.png" },
            altWengines: [
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_05.png" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_01.png" },
                { nombre: "Inferno Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Fire_01.png" }
            ],
            mainStats: { 6: "Impacto", 5: "Daño de Fuego", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_01.png" },
                { nombre: "Inferno Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Fire_01.png" }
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
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_03.png" }
            },
            {
                nombre: "Trio Belobog",
                miembros: [
                    { id: "Koleda", rol: "Aturdidor" },
                    { id: "Ben", rol: "Defensor" },
                    { id: "Soldier 11", rol: "Atacante" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_03.png" }
            }
        ]
    },

    "Anton": {
        buildPremium: {
            wengine: { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_01.png" },
            altWengines: [
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_01.png" }
            ],
            discSet: [
                { nombre: "Thunder Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Crit_01.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Eléctrico", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_01.png" },
            altWengines: [],
            discSet: [
                { nombre: "Thunder Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Crit_01.png" }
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
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_04.png" }
            },
            {
                nombre: "Equipo F2P de Anton",
                miembros: [
                    { id: "Anton", rol: "Atacante" },
                    { id: "Anby", rol: "Aturdidor" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_04.png" }
            }
        ]
    },

    "Ben": {
        buildPremium: {
            wengine: { nombre: "Big Cylinder", imagen: "https://placehold.co/100x100?text=W-Engine+Ben" },
            altWengines: [
                { nombre: "Spring Embrace", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_11.png" }
            ],
            discSet: [
                { nombre: "Soul Rock", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_DEF_01.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Energy_01.png" }
            ],
            mainStats: { 6: "DEF%", 5: "DEF%", 4: "DEF%" },
            substats: ["DEF%", "Vida%", "Regen. de Energía"]
        },
        buildF2P: {
            wengine: { nombre: "Spring Embrace", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_11.png" },
            altWengines: [],
            discSet: [
                { nombre: "Soul Rock", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_DEF_01.png" },
                { nombre: "Swing Jazz", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Energy_01.png" }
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
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_02.png" }
            },
            {
                nombre: "Belobog Híbrido",
                miembros: [
                    { id: "Ben", rol: "Defensor" },
                    { id: "Koleda", rol: "Aturdidor" },
                    { id: "Ellen", rol: "Atacante" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_03.png" }
            }
        ]
    },

    "Soukaku": {
        buildPremium: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://www.korometa.com/wp-content/uploads/2024/07/kaboom-the-cannon.png" },
            altWengines: [
                { nombre: "Weeping Cradle", imagen: "https://mintparm.jp/zenlesszonezero/wp-content/uploads/2024/09/Weeping-Cradle.webp" }
            ],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Energy_01.png" },
                { nombre: "Polar Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Ice_01.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Regen. de Energía", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://www.korometa.com/wp-content/uploads/2024/07/kaboom-the-cannon.png" },
            altWengines: [],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Energy_01.png" },
                { nombre: "Polar Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Ice_01.png" }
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
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_02.png" }
            },
            {
                nombre: "Monohielo Victoria",
                miembros: [
                    { id: "Ellen", rol: "Atacante" },
                    { id: "Lycaon", rol: "Aturdidor" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_02.png" }
            }
        ]
    },

    "Yanagi": {
        buildPremium: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_08.png" },
            altWengines: [
                { nombre: "Rainforest Gourmet", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_10.png" }
            ],
            discSet: [
                { nombre: "Freedom Blues", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Anomaly_01.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño Eléctrico", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Freedom Blues", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Anomaly_01.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" }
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
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_04.png" }
            },
            {
                nombre: "Anomalía Eléctrica Disorder",
                miembros: [
                    { id: "Yanagi", rol: "Anomalo" },
                    { id: "Nangong Yu", rol: "Aturdidor" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_02.png" }
            }
        ]
    },

    "Harumasa": {
        buildPremium: {
            wengine: { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_01.png" },
            altWengines: [
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_01.png" }
            ],
            discSet: [
                { nombre: "Thunder Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Crit_01.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño Eléctrico", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_01.png" },
            altWengines: [],
            discSet: [
                { nombre: "Thunder Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Crit_01.png" }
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
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_04.png" }
            },
            {
                nombre: "Ofensiva con Aturdidor",
                miembros: [
                    { id: "Harumasa", rol: "Atacante" },
                    { id: "Qingyi", rol: "Aturdidor" },
                    { id: "Rina", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_04.png" }
            }
        ]
    },

    "Miyabi": {
        buildPremium: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_08.png" },
            altWengines: [
                { nombre: "Rainforest Gourmet", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_10.png" }
            ],
            discSet: [
                { nombre: "Polar Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Ice_01.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Anomaly_01.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño de Hielo", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Polar Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Ice_01.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Anomaly_01.png" }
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
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_02.png" }
            },
            {
                nombre: "Equipo Burnice-Yuzuha",
                miembros: [
                    { id: "Miyabi", rol: "Anomalo" },
                    { id: "Burnice", rol: "Anomalo" },
                    { id: "Ukinami Yuzuha", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_02.png" }
            }
        ]
    },

    "Qingyi": {
        buildPremium: {
            wengine: { nombre: "The Restrained", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_06.png" },
            altWengines: [
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_05.png" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_01.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" }
            ],
            mainStats: { 6: "Impacto", 5: "Daño Eléctrico", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_01.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" }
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
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_04.png" }
            },
            {
                nombre: "Nexo Eléctrico",
                miembros: [
                    { id: "Qingyi", rol: "Aturdidor" },
                    { id: "Zhu Yuan", rol: "Atacante" },
                    { id: "Nicole", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_04.png" }
            }
        ]
    },

    "Seth": {
        buildPremium: {
            wengine: { nombre: "Tusks of Fury", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_14.png" },
            altWengines: [
                { nombre: "Bunny Band", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_07.png" }
            ],
            discSet: [
                { nombre: "Soul Rock", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_DEF_01.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" }
            ],
            mainStats: { 6: "DEF%", 5: "DEF%", 4: "DEF%" },
            substats: ["DEF%", "Vida%", "Regen. de Energía"]
        },
        buildF2P: {
            wengine: { nombre: "Bunny Band", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_07.png" },
            altWengines: [],
            discSet: [
                { nombre: "Soul Rock", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_DEF_01.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" }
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
                bangboo: { nombre: "Officer Cui", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_08.png" }
            },
            {
                nombre: "Defensa Anómala",
                miembros: [
                    { id: "Seth", rol: "Defensor" },
                    { id: "Grace", rol: "Anomalo" },
                    { id: "Yanagi", rol: "Anomalo" }
                ],
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_04.png" }
            }
        ]
    },

    "Lucy": {
        buildPremium: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://www.korometa.com/wp-content/uploads/2024/07/kaboom-the-cannon.png" },
            altWengines: [
                { nombre: "Weeping Cradle", imagen: "https://mintparm.jp/zenlesszonezero/wp-content/uploads/2024/09/Weeping-Cradle.webp" }
            ],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Energy_01.png" },
                { nombre: "Inferno Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Fire_01.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Regen. de Energía", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://www.korometa.com/wp-content/uploads/2024/07/kaboom-the-cannon.png" },
            altWengines: [],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Energy_01.png" },
                { nombre: "Inferno Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Fire_01.png" }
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
                bangboo: { nombre: "Bangboo de Combate", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_06.png" }
            },
            {
                nombre: "Equipo Lucy-Soldier",
                miembros: [
                    { id: "Lucy", rol: "Auxiliar" },
                    { id: "Soldier 11", rol: "Atacante" },
                    { id: "Lighter", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Bangboo de Combate", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_06.png" }
            }
        ]
    },

    "Piper": {
        buildPremium: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_08.png" },
            altWengines: [
                { nombre: "Rainforest Gourmet", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_10.png" }
            ],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Physical_01.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Anomaly_01.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño Físico", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Physical_01.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Anomaly_01.png" }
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
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_05.png" }
            },
            {
                nombre: "Piper y los Belobog",
                miembros: [
                    { id: "Piper", rol: "Anomalo" },
                    { id: "Koleda", rol: "Aturdidor" },
                    { id: "Ben", rol: "Defensor" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_03.png" }
            }
        ]
    },

    "Burnice": {
        buildPremium: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_08.png" },
            altWengines: [
                { nombre: "Rainforest Gourmet", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_10.png" }
            ],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Fire_01.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Anomaly_01.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño de Fuego", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Fire_01.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Anomaly_01.png" }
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
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_03.png" }
            },
            {
                nombre: "Fogata de Jane",
                miembros: [
                    { id: "Burnice", rol: "Anomalo" },
                    { id: "Jane Doe", rol: "Anomalo" },
                    { id: "Seth", rol: "Defensor" }
                ],
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_03.png" }
            }
        ]
    },

    "Caesar": {
        buildPremium: {
            wengine: { nombre: "Tusks of Fury", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_14.png" },
            altWengines: [
                { nombre: "Bunny Band", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_07.png" }
            ],
            discSet: [
                { nombre: "Soul Rock", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_DEF_01.png" },
                { nombre: "Fanged Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Physical_01.png" }
            ],
            mainStats: { 6: "DEF%", 5: "DEF%", 4: "DEF%" },
            substats: ["DEF%", "Vida%", "Regen. de Energía"]
        },
        buildF2P: {
            wengine: { nombre: "Bunny Band", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_07.png" },
            altWengines: [],
            discSet: [
                { nombre: "Soul Rock", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_DEF_01.png" },
                { nombre: "Fanged Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Physical_01.png" }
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
                bangboo: { nombre: "Avocaboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_07.png" }
            },
            {
                nombre: "Carretera Dorada",
                miembros: [
                    { id: "Caesar", rol: "Defensor" },
                    { id: "Evelyn", rol: "Atacante" },
                    { id: "Astra Yao", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Avocaboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_07.png" }
            }
        ]
    },

    "Lighter": {
        buildPremium: {
            wengine: { nombre: "Hellfire Gears", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_04.png" },
            altWengines: [
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_05.png" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_01.png" },
                { nombre: "Inferno Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Fire_01.png" }
            ],
            mainStats: { 6: "Impacto", 5: "Daño de Fuego", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_01.png" },
                { nombre: "Inferno Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Fire_01.png" }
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
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_03.png" }
            },
            {
                nombre: "Lighter Hielo",
                miembros: [
                    { id: "Lighter", rol: "Aturdidor" },
                    { id: "Ellen", rol: "Atacante" },
                    { id: "Soukaku", rol: "Auxiliar" }
                ],
                bangboo: { nombre: "Sharkboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_02.png" }
            }
        ]
    },

    "Pulchra": {
        buildPremium: {
            wengine: { nombre: "The Restrained", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_06.png" },
            altWengines: [
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_05.png" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_01.png" },
                { nombre: "Fanged Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Physical_01.png" }
            ],
            mainStats: { 6: "Impacto", 5: "Daño Físico", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_01.png" },
                { nombre: "Fanged Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Physical_01.png" }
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
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_05.png" }
            },
            {
                nombre: "Pulchra Triunfal",
                miembros: [
                    { id: "Pulchra", rol: "Aturdidor" },
                    { id: "Piper", rol: "Anomalo" },
                    { id: "Caesar", rol: "Defensor" }
                ],
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_05.png" }
            }
        ]
    },

    "Astra Yao": {
        buildPremium: {
            wengine: { nombre: "Weeping Cradle", imagen: "https://mintparm.jp/zenlesszonezero/wp-content/uploads/2024/09/Weeping-Cradle.webp" },
            altWengines: [
                { nombre: "Kaboom the Cannon", imagen: "https://www.korometa.com/wp-content/uploads/2024/07/kaboom-the-cannon.png" }
            ],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Energy_01.png" },
                { nombre: "Chaotic Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Ether_01.png" }
            ],
            mainStats: { 6: "Regen. de Energía", 5: "ATQ%", 4: "ATQ%" },
            substats: ["ATQ%", "Regen. de Energía", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Kaboom the Cannon", imagen: "https://www.korometa.com/wp-content/uploads/2024/07/kaboom-the-cannon.png" },
            altWengines: [],
            discSet: [
                { nombre: "Swing Jazz", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Energy_01.png" },
                { nombre: "Chaotic Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Ether_01.png" }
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
                bangboo: { nombre: "Resonaboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_05.png" }
            },
            {
                nombre: "Estrella Trípode",
                miembros: [
                    { id: "Astra Yao", rol: "Auxiliar" },
                    { id: "Evelyn", rol: "Atacante" },
                    { id: "Qingyi", rol: "Aturdidor" }
                ],
                bangboo: { nombre: "Resonaboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_05.png" }
            }
        ]
    },

    "Evelyn": {
        buildPremium: {
            wengine: { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_01.png" },
            altWengines: [
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_01.png" }
            ],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Fire_01.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Crit_01.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Fuego", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_01.png" },
            altWengines: [],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Fire_01.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Crit_01.png" }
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
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_03.png" }
            }
        ]
    },

    "Soldier 11": {
        buildPremium: {
            wengine: { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_01.png" },
            altWengines: [
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_01.png" }
            ],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Fire_01.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Crit_01.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Fuego", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_01.png" },
            altWengines: [],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Fire_01.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Crit_01.png" }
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
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_03.png" }
            }
        ]
    },

    "Trigger": {
        buildPremium: {
            wengine: { nombre: "The Restrained", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_06.png" },
            altWengines: [
                { nombre: "Precious Fossilized Core", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_05.png" }
            ],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_01.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" }
            ],
            mainStats: { 6: "Impacto", 5: "Daño Eléctrico", 4: "Prob. Crítico" },
            substats: ["Impacto", "ATQ%", "Prob. Crítico"]
        },
        buildF2P: {
            wengine: { nombre: "Demara Battery Mark II", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_04.png" },
            altWengines: [],
            discSet: [
                { nombre: "Shockstar Disco", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Stun_01.png" },
                { nombre: "Thunder Metal", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Electric_01.png" }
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
                bangboo: { nombre: "Plugboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_S_04.png" }
            }
        ]
    },

    "Orphie y Magus": {
        buildPremium: {
            wengine: { nombre: "The Brimstone", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_S_01.png" },
            altWengines: [
                { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_01.png" }
            ],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Fire_01.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Crit_01.png" }
            ],
            mainStats: { 6: "ATQ%", 5: "Daño de Fuego", 4: "Prob. Crítico / Daño Crítico" },
            substats: ["Prob. Crítico", "Daño Crítico", "ATQ%"]
        },
        buildF2P: {
            wengine: { nombre: "Starlight Engine", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_01.png" },
            altWengines: [],
            discSet: [
                { nombre: "Inferno Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Fire_01.png" },
                { nombre: "Woodpecker Electro", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Crit_01.png" }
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
                bangboo: { nombre: "Cryboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_03.png" }
            }
        ]
    },

    "Alice Thymefield": {
        buildPremium: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_08.png" },
            altWengines: [
                { nombre: "Rainforest Gourmet", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_10.png" }
            ],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Physical_01.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Anomaly_01.png" }
            ],
            mainStats: { 6: "Maestría de Anomalía", 5: "Daño Físico", 4: "Prob. de Anomalía" },
            substats: ["Maestría de Anomalía", "ATQ%", "Penetración"]
        },
        buildF2P: {
            wengine: { nombre: "Weeping Gemini", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Weapon_A_08.png" },
            altWengines: [],
            discSet: [
                { nombre: "Fanged Metal", piezas: 4, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Physical_01.png" },
                { nombre: "Freedom Blues", piezas: 2, imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Equip_Anomaly_01.png" }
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
                bangboo: { nombre: "Luckyboo", imagen: "https://zzz.gg/_ipx/w_200&q_70/images/Bangboo_A_05.png" }
            }
        ]
    }

};