const SKILLS = [
  ["acrobatics","Acrobatiek","DEX"],["animal","Dierenhandel","WIS"],["arcana","Arcana","INT"],
  ["athletics","Atletiek","STR"],["deception","Bedrog","CHA"],["history","Geschiedenis","INT"],
  ["insight","Inzicht","WIS"],["intimidation","Intimidatie","CHA"],["investigation","Onderzoek","INT"],
  ["medicine","Geneeskunde","WIS"],["nature","Natuur","INT"],["perception","Perceptie","WIS"],
  ["performance","Optreden","CHA"],["persuasion","Overtuigen","CHA"],["religion","Religie","INT"],
  ["sleight","Vingervlug","DEX"],["stealth","Geruisloosheid","DEX"],["survival","Overleven","WIS"]
];

const ABILITIES = [["str","STR","Kracht"],["dex","DEX","Behendigheid"],["con","CON","Constitutie"],["int","INT","Intelligentie"],["wis","WIS","Wijsheid"],["cha","CHA","Charisma"]];

const RACES = [
  {
    id:"aasimar", name:"Aasimar", size:"Medium", speed:30,
    desc:" Draagsters van een goddelijke vonk; menselijk van uiterlijk maar met hemelse krachten.",
    traits:[
      {name:"Celestial Resistance", desc:"Weerstand tegen necrotisch en radiant schade."},
      {name:"Darkvision", desc:"Zie 60 ft in dim light en darkness."},
      {name:"Healing Hands", desc:"1×/Long Rest: raak een wezen aan voor hit points gelijk aan je level."},
      {name:"Light Bearer", desc:"Je kent de cantrip Light (CHA)."}
    ],
    choices:[
      {id:"revelation", label:"Celestial Revelation (vanaf level 3)", type:"option", n:1, lvl:3,
       desc:"Kies je hemelse manifestatie.",
       options:[["Heavenly Wings","Vlieg gelijk aan je snelheid (bonus action, 1 min)."],["Inner Radiance","Radiant schade-aura 5 ft."],["Necrotic Shroud","Vijanden binnen 10 ft maken CHA-save (frightened + necrotic schade)."]]}
    ]
  },
  {
    id:"dragonborn", name:"Dragonborn", size:"Medium", speed:30,
    desc:"Afstammelingen van draken met schubben, ademschade en trots.",
    traits:[
      {name:"Breath Weapon", desc:"Adem uit (i.p.v. een aanval): d6's radiant/necrotisch o.i.d., save DEX. Schade stijgt met level.",},
      {name:"Damage Resistance", desc:"Weerstand tegen het schadetype van je afkomst."},
      {name:"Darkvision", desc:"Zie 60 ft in het donker."},
      {name:"Draconic Flight (lvl 5+)", desc:"Bonus action: vliegvleugels, snelheid gelijk aan je Speed."}
    ],
    choices:[
      {id:"ancestry", label:"Draconic Ancestry", type:"option", n:1, lvl:1,
       desc:"Bepaalt je ademschadetype en weerstand.",
       options:[["Black (Zuur)","Breath: zuur, resist: zuur"],["Blue (Bliksem)","Breath: bliksem, resist: bliksem"],["Brass (Vuur)","Breath: vuur, resist: vuur"],["Bronze (Bliksem)","Breath: bliksem, resist: bliksem"],["Copper (Zuur)","Breath: zuur, resist: zuur"],["Gold (Vuur)","Breath: vuur, resist: vuur"],["Green (Gift)","Breath: gift, resist: gift"],["Red (Vuur)","Breath: vuur, resist: vuur"],["Silver (Kou)","Breath: kou, resist: kou"],["White (Kou)","Breath: kou, resist: kou"]]}
    ]
  },
  {
    id:"dwarf", name:"Dwerg (Dwarf)", size:"Medium", speed:30,
    desc:"Geharde bergbewoners met een stevige build en eeuwenoude tradities.",
    traits:[
      {name:"Darkvision", desc:"Zie 120 ft in het donker."},
      {name:"Dwarven Resilience", desc:"Advantage op saves tegen gift; weerstand tegen gift-schade."},
      {name:"Dwarven Toughness", desc:"+1 hit point per level."},
      {name:"Stonecunning", desc:"Bonus action: Advantage op History-checks over metselwerk; verdubbel proficiency."}
    ],
    choices:[]
  },
  {
    id:"elf", name:"Elf", size:"Medium", speed:30,
    desc:"Graciëuze wezens van de Feywild met een lange levensduur en scherpe zintuigen.",
    traits:[
      {name:"Darkvision", desc:"Zie 60 ft in het donker (120 ft als Drow)."},
      {name:"Fey Ancestry", desc:"Advantage op saves tegen Charmed."},
      {name:"Keen Senses", desc:"Proficiency in één skill naar keuze."},
      {name:"Trance", desc:"Je hoeft niet te slapen; 4 uur mediteren volstaat."}
    ],
    choices:[
      {id:"lineage", label:"Elf Lineage", type:"option", n:1, lvl:1,
       desc:"Kies je elfenlijn.",
       options:[["Drow","Darkvision 120 ft; kent Dancing Lights; op lvl 3 Faerie Fire, lvl 5 Darkness (CHA)."],["High Elf","Kies een Wizard-cantrip (INT); extra cantrip op lvl 3 en 5."],["Wood Elf","Snelheid 35 ft; na een Short Rest verberg je jezelf effectief (natuurlijke masking)."]]},
      {id:"keen", label:"Keen Senses skill", type:"skill", n:1, lvl:1, from:["insight","perception","survival"], desc:"Kies 1 van: Insight, Perception, Survival."},
      {id:"highelfcantrip", label:"High Elf cantrip", type:"option", n:1, lvl:1,
       desc:"Alleen bij High Elf lineage.",
       options:[["Fire Bolt (Wizard, INT)","1d10 vuur op afstand"],["Light (Wizard, INT)","Lichtbron"],["Mage Hand (Wizard, INT)","Spookhand"],["Message (Wizard, INT)","Fluisterboodschap"],["Minor Illusion (Wizard, INT)","Illusie"],["Prestidigitation (Wizard, INT)","Trucjes"]]}
    ]
  },
  {
    id:"gnome", name:"Gnome", size:"Small", speed:30,
    desc:"Kleine uitvinders en tovenaars met enorme nieuwsgierigheid.",
    traits:[
      {name:"Darkvision", desc:"Zie 60 ft in het donker."},
      {name:"Gnomish Cunning", desc:"Advantage op INT, WIS en CHA saves tegen magie."}
    ],
    choices:[
      {id:"lineage", label:"Gnome Lineage", type:"option", n:1, lvl:1,
       desc:"Kies je gnomische lijn.",
       options:[["Forest Gnome","Kent Animal Friendship; 1×/Long Rest Speak with Animals (Small, bossen)."],["Rock Gnome","Kent een cantrip met een illusietruc; technisch vernuft met speelgoed/tooling."]]}
    ]
  },
  {
    id:"goliath", name:"Goliath", size:"Medium", speed:35,
    desc:"Kin van stenen reuzen; groot, sterk en gedreven door fair play.",
    traits:[
      {name:"Giant Ancestry", desc:"Kies één reuzenkracht (1×/Short Rest)."},
      {name:"Large Form (lvl 5+)", desc:"Bonus action: word Large 1 min, +2d6 schade & Advantage op STR-checks."},
      {name:"Powerful Build", desc:"Draag/druk 5× je gewicht-limiet."}
    ],
    choices:[
      {id:"ancestry", label:"Giant Ancestry", type:"option", n:1, lvl:1,
       desc:"Kies je reuzenerfgoed.",
       options:[["Cloud's Jaunt","Bonus action: teleport 30 ft."],["Fire's Burn","+1d10 vuurschade bij een hit."],["Frost's Chill","Doel maakt CON-save anders doet minder schade deze beurt."],["Hill's Tumble","Bonus action: shove 10 ft."],["Stone's Endurance","Reactie: verminder schade met 1d12 + CON-mod."]]}
    ]
  },
  {
    id:"halfling", name:"Halfling", size:"Small", speed:30,
    desc:"Optimistische kleine avonturiers met verrassend veel geluk.",
    traits:[
      {name:"Brave", desc:"Advantage op saves tegen Frightened."},
      {name:"Halfling Nimbleness", desc:"Beweeg door de ruimte van grotere wezens."},
      {name:"Luck", desc:"Herrol een d20-rol 1× als je een 1 rolt."},
      {name:"Naturally Stealthy", desc:"Verberg achter grotere wezens."}
    ],
    choices:[]
  },
  {
    id:"human", name:"Mens (Human)", size:"Medium", speed:30,
    desc:"Veelzijdig en ambitieus; de meest aanpasbare soort.",
    traits:[
      {name:"Resourceful", desc:"Krijg Heroic Inspiration bij elke Long Rest."},
      {name:"Skill Versatility", desc:"Proficiency in één skill naar keuze."}
    ],
    choices:[
      {id:"skill", label:"Skill Versatility", type:"skill", n:1, lvl:1, from:"any", desc:"Kies één willekeurige skill."}
    ]
  },
  {
    id:"orc", name:"Orc", size:"Medium", speed:30,
    desc:"Sterke, standvastige strijders van de wildernis.",
    traits:[
      {name:"Adrenaline Rush", desc:"Bonus action: Dash; resistance tegen Exhaustion."},
      {name:"Darkvision", desc:"Zie 60 ft in het donker."},
      {name:"Relentless Endurance", desc:"1×/Long Rest: val niet op 0 HP als je op 1+ HP blijft."}
    ],
    choices:[]
  },
  {
    id:"tiefling", name:"Tiefling", size:"Medium", speed:30,
    desc:"Draagsters van een duivels erfgoed, met hoorns en een pittige blik.",
    traits:[
      {name:"Darkvision", desc:"Zie 60 ft in het donker."},
      {name:"Otherworldly Presence", desc:"Advantage op CHA-checks tegen wezens die nog niet met je spraken."}
    ],
    choices:[
      {id:"legacy", label:"Fiendish Legacy", type:"option", n:1, lvl:1,
       desc:"Kies je duivelsbloed.",
       options:[["Abyssal","Resist gift; kent Poison Spray; lvl 3 Ray of Sickness, lvl 5 Hold Person (CHA)."],["Infernal","Resist vuur; kent Fire Bolt; lvl 3 Hellish Rebuke, lvl 5 Darkness (CHA)."],["Mephistophelean","Resist kou; kent Mage Hand; lvl 3 Burning Hands, lvl 5 Flame Blade (CHA)."]]}
    ]
  }
];

const BACKGROUNDS = [
  {id:"acolyte", name:"Acolyte", desc:"Je diende in een tempel en leerde de rituelen van je geloof.",
   abilities:["INT","WIS","CHA"], feat:"Magic Initiate (Cleric)", skills:["insight","religion"], tool:"Calligrapher's Tools",
   equipment:["Boek van gebeden","Holy Symbol","5 stukken joss paper","Vestmenten","15 gp"]},
  {id:"artisan", name:"Artisan", desc:"Je leerde een ambacht in een gilde van vakmensen.",
   abilities:["STR","DEX","INT"], feat:"Crafter", skills:["investigation","persuasion"], tool:"Artisan's Tools (kies 1)",
   equipment:["Artisan's tools","2 pouches","Gereedschapsset","32 gp"]},
  {id:"charlatan", name:"Charlatan", desc:"Je leeft van het misleiden van anderen.",
   abilities:["DEX","CON","CHA"], feat:"Skilled", skills:["deception","sleight"], tool:"Forgery Kit",
   equipment:["Forgery kit","Costume","Belangrijkste 'bewijsstuk'", "15 gp"]},
  {id:"criminal", name:"Criminal", desc:"Je verdiende je brood met illegaal werk.",
   abilities:["DEX","CON","INT"], feat:"Alert", skills:["deception","stealth"], tool:"Thieves' Tools",
   equipment:["2 daggers","Thieves' tools","Crowbar","2 pouches","16 gp"]},
  {id:"entertainer", name:"Entertainer", desc:"Je trad op voor publiek en levende je van applaus.",
   abilities:["DEX","CON","CHA"], feat:"Musician", skills:["acrobatics","performance"], tool:"Musical Instrument (kies 1)",
   equipment:["Musical instrument","2 kostuums","Pomades en parfums","11 gp"]},
  {id:"farmer", name:"Farmer", desc:"Je groeide op het land op, met harde zomers en stille winters.",
   abilities:["STR","CON","WIS"], feat:"Tough", skills:["animal","nature"], tool:"Carpenter's Tools",
   equipment:["Sickle","Carpenter's tools","Heirloom","Hooivork","10 gp"]},
  {id:"guard", name:"Guard", desc:"Je hield de orde in een stad, fort of karavaan.",
   abilities:["STR","INT","WIS"], feat:"Alert", skills:["athletics","perception"], tool:"Gaming Set (kies 1)",
   equipment:["Spear","Light Crossbow + 20 bolts","Chain Shirt","Manacles","12 gp"]},
  {id:"guide", name:"Guide", desc:"Je kent de wildernis als je eigen broekzak.",
   abilities:["DEX","CON","WIS"], feat:"Magic Initiate (Druid)", skills:["stealth","survival"], tool:"Cartographer's Tools",
   equipment:["Shortbow + 20 arrows","Cartographer's tools","Bedrol","Tent","16 gp"]},
  {id:"hermit", name:"Hermit", desc:"Jaren van stilte en studie in afzondering.",
   abilities:["CON","WIS","CHA"], feat:"Healer", skills:["medicine","religion"], tool:"Herbalism Kit",
   equipment:["Quarterstaff","Herbalism kit","Lantaarn + olie","Boek","13 gp"]},
  {id:"merchant", name:"Merchant", desc:"Je leefde van handel en onderhandeling.",
   abilities:["CON","INT","CHA"], feat:"Lucky", skills:["animal","persuasion"], tool:"Navigator's Tools",
   equipment:["Navigator's tools","2 pouches","Reiskleren","Handelswaar","22 gp"]},
  {id:"noble", name:"Noble", desc:"Je bent geboren in macht, rijkdom en verantwoordelijkheid.",
   abilities:["STR","INT","CHA"], feat:"Skilled", skills:["history","persuasion"], tool:"Musical Instrument (kies 1)",
   equipment:["Musical instrument","Fijne kleding","Perfume","Papier en inkt","25 gp"]},
  {id:"sage", name:"Sage", desc:"Je wijdde je leven aan kennis en onderzoek.",
   abilities:["CON","INT","WIS"], feat:"Magic Initiate (Wizard)", skills:["arcana","history"], tool:"Calligrapher's Tools",
   equipment:["Quarterstaff","Calligrapher's tools","Boek","Pergament en inkt","8 gp"]},
  {id:"sailor", name:"Sailor", desc:"Je werk op de zeeën leerde je wind, golven en gevaar kennen.",
   abilities:["STR","DEX","WIS"], feat:"Tavern Brawler", skills:["acrobatics","perception"], tool:"Navigator's Tools",
   equipment:["Dagger","Navigator's tools","Rope","Souvenir","20 gp"]},
  {id:"scribe", name:"Scribe", desc:"Je kopieerde documenten en hield archieven bij.",
   abilities:["DEX","INT","WIS"], feat:"Skilled", skills:["investigation","perception"], tool:"Calligrapher's Tools",
   equipment:["Calligrapher's tools","Fijne kleren","Lantaarn + olie","Inkt en papier","22 gp"]},
  {id:"soldier", name:"Soldier", desc:"Je diende in een leger of militie.",
   abilities:["STR","DEX","CON"], feat:"Savage Attacker", skills:["athletics","intimidation"], tool:"Gaming Set (kies 1)",
   equipment:["Spear","Shortbow + 20 arrows","Leather armor","Tactische game set","14 gp"]},
  {id:"wayfarer", name:"Wayfarer", desc:"Je bent een zwerver met veel geluk en geheimen.",
   abilities:["DEX","WIS","CHA"], feat:"Lucky", skills:["insight","stealth"], tool:"Thieves' Tools",
   equipment:["2 daggers","Thieves' tools","Gaming set","Bedrol","16 gp"]}
];

const ORIGIN_FEATS = ["alert","crafter","healer","lucky","magicinitiate","musician","savageattacker","skilled","tavernbrawler","tough"];

const FEATS = [
  {id:"asi21", name:"Ability Score Improvement (+2/+1)", type:"asi", desc:"Verhoog één ability met 2 en een andere met 1 (of twee met +1).", asi:"21"},
  {id:"asi11", name:"Ability Score Improvement (+1/+1)", type:"asi", desc:"Verhoog twee abilities elk met 1.", asi:"11"},
  {id:"asi1", name:"Ability Score Improvement (+1)", type:"asi", desc:"Verhoog één ability met 1.", asi:"1"},
  {id:"alert", name:"Alert", type:"origin", desc:"+5 Initiative; je kan niet verrast worden; geef Initiative-bonus door aan bondgenoten die je kunt zien."},
  {id:"crafter", name:"Crafter", type:"origin", desc:"Sneller craften; 20% korting op niet-magische items; 2×/Long Rest een gratis Common-magisch item."},
  {id:"healer", name:"Healer", desc:"Battle Medic: heal met Healer's Kit als bonus action; 4×/day 1d8 + med + HP-dice als Healing Word.", type:"origin"},
  {id:"lucky", name:"Lucky", type:"origin", desc:"Luck Points gelijk aan je Proficiency Bonus: herrol d20's."},
  {id:"magicinitiateC", name:"Magic Initiate (Cleric)", type:"origin", desc:"2 Cleric cantrips + 1 level-1 Cleric spell 1×/Long Rest."},
  {id:"magicinitiateD", name:"Magic Initiate (Druid)", type:"origin", desc:"2 Druid cantrips + 1 level-1 Druid spell 1×/Long Rest."},
  {id:"magicinitiateW", name:"Magic Initiate (Wizard)", type:"origin", desc:"2 Wizard cantrips + 1 level-1 Wizard spell 1×/Long Rest."},
  {id:"musician", name:"Musician", type:"origin", desc:"Instrument-proficiency; geef Heroic Inspiration aan bondgenoten (aantal = CHA-mod)."},
  {id:"savageattacker", name:"Savage Attacker", type:"origin", desc:"1×/beurt: herrol wapenschade en gebruik het hoogste resultaat."},
  {id:"skilled", name:"Skilled", type:"origin", desc:"Proficiency in 2 skills of tools naar keuze."},
  {id:"tavernbrawler", name:"Tavern Brawler", type:"origin", desc:"Unarmed 1d4; push 5 ft na een hit; rerol 1s op onbewapende/improvised schade."},
  {id:"tough", name:"Tough", type:"origin", desc:"+2 hit points per level."},
  {id:"actor", name:"Actor", type:"general", desc:"+1 CHA; Advantage bij deactiveren van imitatie; nabootsen van stemmen."},
  {id:"athlete", name:"Athlete", type:"general", desc:"+1 STR of DEX; sta op met 5 ft beweging; klim zelfs zonder extra kosten; hop na run."},
  {id:"charger", name:"Charger", type:"general", desc:"Bonus action Dash; +5 ft bereik; na Dash: +1d8 schade of shove."},
  {id:"crossbowexpert", name:"Crossbow Expert", type:"general", desc:"Geen loading-beperking; geen disadvantage op korte afstand; +1d6 schade bij Lite Crossbow op 5 ft."},
  {id:"crusher", name:"Crusher", type:"general", desc:"+1 STR of CON; push 5 ft na bludgeoning-hit; 1×/beurt kritiek = Advantage voor volgende aanval."},
  {id:"defensiveduelist", name:"Defensive Duelist", type:"general", prereq:"DEX 13", desc:"Reactie met finesse-wapen: +PB aan AC tegen 1 aanval."},
  {id:"dualwielder", name:"Dual Wielder", type:"general", desc:"+1 AC met 2 wapens; ook non-light wapens; quick draw."},
  {id:"durable", name:"Durable", type:"general", desc:"+1 CON; Hit Dice-herstel minimum = 2× CON-mod."},
  {id:"grappler", name:"Grappler", type:"general", desc:"+1 STR of DEX; Advantage op grapples; verplaatsen van gegrabde wezens."},
  {id:"greatweaponmaster", name:"Great Weapon Master", type:"general", desc:"Bonus action attack na kritiek/kill met heavy wapen; -5 aanval, +10 schade (Heavy Weapon Mastery)."},
  {id:"heavyarmormaster", name:"Heavy Armor Master", type:"general", desc:"+1 STR; verminder physieke schade met PB bij heavy armor."},
  {id:"inspiringleader", name:"Inspiring Leader", type:"general", prereq:"CHA 13", desc:"10 min speech: temp HP = level + CHA-mod voor 6 bondgenoten."},
  {id:"mageslayer", name:"Mage Slayer", type:"general", desc:"Reactie-aanval op concentratie; Advantage op saves tegen spells van je aanvaller; Concentratie-broken bij kritiek."},
  {id:"martialadept", name:"Martial Adept", type:"general", desc:"1 Maneuver (d6) + 1 Superiority Die, herstel bij Short/Long Rest."},
  {id:"mediumarmormaster", name:"Medium Armor Master", type:"general", desc:"Geen stealth-nadeel op medium armor; max DEX 3."},
  {id:"mountedcombatant", name:"Mounted Combatant", type:"general", desc:"Advantage op aanvallen tegen kleinere wezens op je mount; mount negeert doel; DEX-save half voor mount."},
  {id:"piercer", name:"Piercer", type:"general", desc:"+1 STR of DEX; herrol 1 schadedie; kritiek = +1d6 piercing."},
  {id:"polearmmaster", name:"Polearm Master", type:"general", desc:"Bonus action butt-strike 1d4; reactie-aanval bij binnentreden bereik."},
  {id:"resilient", name:"Resilient", type:"general", needsAbility:true, desc:"+1 in één ability en proficiency in de bijbehorende save."},
  {id:"sentinel", name:"Sentinel", type:"general", desc:"Reactie-aanval verlaagt snelheid naar 0; extra reactie bij Disengage naast je."},
  {id:"sharpshooter", name:"Sharpshooter", type:"general", desc:"Geen disadvantage op lange afstand; negeer cover; -5 aanval +10 schade."},
  {id:"slasher", name:"Slasher", type:"general", desc:"+1 STR of DEX; verlaag snelheid doel 10 ft; kritiek = disadvantage op aanvallen."},
  {id:"warcaster", name:"War Caster", type:"general", prereq:"Spellcasting", desc:"Advantage op Concentratie-saves; cast als opportunity attack; hands vol met components."},
  {id:"weaponmaster", name:"Weapon Master", type:"general", desc:"Proficiency in 3 wapens naar keuze; +1 STR of DEX."}
];

const FIGHTING_STYLES = [
  {id:"archery", name:"Archery", desc:"+2 op ranged wapen-aanvallen."},
  {id:"defense", name:"Defense", desc:"+1 AC als je armor draagt."},
  {id:"dueling", name:"Dueling", desc:"+2 schade met één éénhandig wapen (geen tweede wapen)."},
  {id:"greatweapon", name:"Great Weapon Fighting", desc:"Herrol 1s en 2s op tweehandige/versatile schade."},
  {id:"protection", name:"Protection", desc:"Reactie: geef Disadvantage aan een aanval op iemand binnen 5 ft (schild)."},
  {id:"twoweapon", name:"Two-Weapon Fighting", desc:"Voeg ability-modifier toe aan de bonus-action aanval met tweede wapen."},
  {id:"blindfighting", name:"Blind Fighting", desc:"Blindsense binnen 10 ft."},
  {id:"interception", name:"Interception", desc:"Reactie: verminder schade met 1d10 + PB binnen 5 ft."},
  {id:"thrownweapon", name:"Thrown Weapon Fighting", desc:"+2 schade op geworpen aanvallen; gratis terugtrekken uit inventaris."},
  {id:"unarmed", name:"Unarmed Fighting", desc:"Unarmed strikes doen 1d6 (1d8 beide handen vrij); +1d4 bij grab."}
];

const EPIC_BOONS = [
  ["Boon of Combat Prowess","1×/dag: maak een aanval een kritieke hit."],
  ["Boon of Dimensional Travel","Na een Dash: teleport 30 ft."],
  ["Boon of Fate","+2d10 op één d20-rol per Long Rest."],
  ["Boon of Fortitude","Max HP +40; regained HP + HP-dice extra."],
  ["Boon of Irresistible Offense","Bypass resistentie; kritiek = extra schade."],
  ["Boon of Night Spirit","Onzichtbaar & resistant als je Dash gebruikt in dim light."],
  ["Boon of Recovery","1×/dag: herstel de helft van je max HP."],
  ["Boon of Reflexes","+3 Initiative; wees nooit verrast; DEX-save auto-succes 1×/dag."],
  ["Boon of Resilience","Resistantie tegen physieke schade."],
  ["Boon of Skill Mastery","Proficiency in 3 skills; Advantage op één skill-check per dag."],
  ["Boon of Speed","+30 ft snelheid; Dash als bonus action."],
  ["Boon of Spell Recall","Cast level 1-4 spells zonder slots (1×/dag per niveau)."],
  ["Boon of the Unbreakable","Herstel je Concentratie automatisch bij een mislukte save (1×/dag)."]
];

const INVOCATIONS = [
  ["Pact of the Blade","Maak een magisch wapen uit lucht (level 2+)."],
  ["Pact of the Chain","Vang een familiar (level 2+)."],
  ["Pact of the Tome","Boek met 3 extra cantrips (level 2+)."],
  ["Agonizing Blast","Voeg CHA-mod toe aan Eldritch Blast (level 2+)."],
  ["Devil's Sight","Zie 120 ft, zelfs in magische duisternis."],
  ["Fiendish Vigor","Cast False Life op wil (at will)."],
  ["Misty Visions","Cast Silent Image op wil."],
  ["Repelling Blast","Duw 10 ft met Eldritch Blast."],
  ["Armour of Shadows","Cast Mage Armor op wil."],
  ["Beast Speech","Cast Speak with Animals op wil."],
  ["Eldritch Mind","Advantage op Concentratie-saves."],
  ["Eyes of the Rune Keeper","Lees elke geschreven taal."],
  ["Gaze of Two Minds","Zie via een willing wezen dat je raakt."],
  ["One with Shadows","Verberg jezelf in dim light (level 5+)."],
  ["Thirsting Blade","Extra Attack met Pact Blade (level 5+)."],
  ["Whispers of the Grave","Cast Speak with Dead op wil (level 9+)."]
];

const LANGUAGES = ["Common","Draconic","Dwarvish","Elvish","Giant","Gnomish","Goblin","Halfling","Orcish","Abyssal","Celestial","Deep Speech","Infernal","Primordial","Sylvan","Undercommon"];
