const FULL_SLOTS = [
  [2,0,0,0,0,0,0,0,0],[3,0,0,0,0,0,0,0,0],[4,2,0,0,0,0,0,0,0],[4,3,0,0,0,0,0,0,0],
  [4,3,2,0,0,0,0,0,0],[4,3,3,0,0,0,0,0,0],[4,3,3,1,0,0,0,0,0],[4,3,3,2,0,0,0,0,0],
  [4,3,3,3,1,0,0,0,0],[4,3,3,3,2,0,0,0,0],[4,3,3,3,2,1,0,0,0],[4,3,3,3,2,1,0,0,0],
  [4,3,3,3,2,1,1,0,0],[4,3,3,3,2,1,1,0,0],[4,3,3,3,2,1,1,1,0],[4,3,3,3,2,1,1,1,0],
  [4,3,3,3,2,1,1,1,1],[4,3,3,3,3,1,1,1,1],[4,3,3,3,3,2,1,1,1],[4,3,3,3,3,2,2,1,1]
];
const HALF_SLOTS = [
  [2,0,0,0,0],[2,0,0,0,0],[3,0,0,0,0],[3,0,0,0,0],[4,2,0,0,0],[4,2,0,0,0],[4,3,0,0,0],
  [4,3,0,0,0],[4,3,2,0,0],[4,3,2,0,0],[4,3,3,0,0],[4,3,3,0,0],[4,3,3,1,0],[4,3,3,1,0],
  [4,3,3,2,0],[4,3,3,2,0],[4,3,3,3,1],[4,3,3,3,1],[4,3,3,3,2],[4,3,3,3,2]
];
const PACT_SLOTS = [
  [1,1],[2,1],[2,2],[2,2],[2,3],[2,3],[2,4],[2,4],[2,5],[2,5],[3,6],[3,6],[3,7],[3,7],
  [3,8],[3,8],[4,9],[4,9],[4,9],[4,9]
];
const FULL_PREP = [4,5,6,7,9,10,11,12,14,15,16,16,17,18,19,19,20,21,22,22];
const HALF_PREP = [2,3,4,5,6,7,8,9,10,11,12,12,13,14,15,15,16,17,18,18];

function C(lvl,name,desc){return {lvl:lvl,name:name,desc:desc};}

const CLASSES = [
  {
    id:"barbarian", name:"Barbarian", hd:12, saves:["str","con"],
    armor:["Light armor","Medium armor","Shields"], weapons:["Simple","Martial"], tools:[],
    skills:{n:2, from:["animal","athletics","intimidation","nature","perception","survival"]},
    gold:50, featLevels:[4,8,12,16,19], masteryN:2,
    subclasses:[
      {name:"Path of the Berserker", desc:"Frenzy: extra bonus-action aanval tijdens Rage."},
      {name:"Path of the Wild Heart", desc:"Dierlijke geesten; rage-resistenties en totems."},
      {name:"Path of the World Tree", desc:"Levenskracht van de World Tree; teleport en heal."},
      {name:"Path of the Zealot", desc:"Goddelijke woede; extra radiant/necrotic schade."}
    ],
    features:[
      C(1,"Rage","Bonus action: Advantage op STR-checks/saves, +2 schade (stijgt), resist physieke schade. Uses = 3 + CON-mod per Long Rest."),
      C(1,"Unarmored Defense","AC = 10 + DEX-mod + CON-mod (zonder armor)."),
      C(1,"Weapon Mastery","Gebruik de Mastery-eigenschap van 2 wapentypes."),
      C(2,"Dangerous Sense","Bonus action: Advantage op DEX-saves dit beurtdeel."),
      C(2,"Reckless Attack","Advantage op STR-melee-aanvallen; vijanden krijgen Advantage op jou."),
      C(3,"Primal Knowledge","Extra skill-proficiency uit de klassenlijst."),
      C(5,"Extra Attack","Twee aanvallen per Attack-action."),
      C(5,"Fast Movement","+10 ft snelheid (geen heavy armor)."),
      C(7,"Feral Instinct","Advantage op Initiative; handel ook als verrast tijdens Rage."),
      C(7,"Instinctive Pounce","Na Rage: beweeg gelijk aan je snelheid richting vijand."),
      C(9,"Brutal Strike","In plaats van Reckless-Advantage: push 10 ft of extra 1d8 schade + effect."),
      C(11,"Relentless Rage","Als je op 0 HP gaat tijdens Rage: DC 10 CON-save om op 1 HP te blijven."),
      C(13,"Improved Brutal Strike","Brutal Strike geeft extra 1d10 en tweede effectoptie."),
      C(15,"Persistent Rage","Rage eindigt alleen als jij dat kiest of je unconscious raakt."),
      C(17,"Improved Brutal Strike II","Brutal Strike schade wordt 2d10."),
      C(18,"Indomitable Might","Gebruik je STR-score i.p.v. de rol bij STR-checks."),
      C(20,"Primal Champion","STR en CON +4 (max 30).")
    ],
    choices:[
      {id:"mastery", label:"Weapon Mastery (2 wapens)", type:"option", n:2, lvl:1, desc:"Kies 2 wapentypes waarvan je de mastery-eigenschap gebruikt.",
       options:[["Club (Topple)",""],["Dagger (Nick)",""],["Greatclub (Push)",""],["Handaxe (Cleave)",""],["Javelin (Slow)",""],["Light Hammer (Sap)",""],["Mace (Sap)",""],["Quarterstaff (Topple)",""],["Sickle (Nick)",""],["Spear (Sap)",""],["Battleaxe (Cleave)",""],["Flail (Sap)",""],["Glaive (Graze)",""],["Greataxe (Cleave)",""],["Greatsword (Graze)",""],["Halberd (Cleave)",""],["Lance (Topple)",""],["Longsword (Sap)",""],["Maul (Topple)",""],["Morningstar (Sap)",""],["Pike (Push)",""],["Warhammer (Push)",""],["Whip (Slow)",""],["Longbow (Vex)",""],["Shortbow (Vex)",""],["Light Crossbow (Vex)",""],["Heavy Crossbow (Push)",""]]}
    ]
  },
  {
    id:"bard", name:"Bard", hd:8, saves:["dex","cha"],
    armor:["Light armor"], weapons:["Simple"], tools:["1 muziekinstrument"],
    skills:{n:3, from:"any"},
    gold:125, featLevels:[4,8,12,16,19],
    casting:{type:"full", ability:"cha", cantrips:[2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4]},
    subclasses:[
      {name:"College of Dance", desc:"Unarmored Defense CHA; bonus-action Bardic Inspiration; dansende strikes."},
      {name:"College of Glamour", desc:"Charm en macht over groepen; mentale commando's."},
      {name:"College of Lore", desc:"Bonus-proficiencies; Cutting Words; extra Magical Secrets."},
      {name:"College of Valor", desc:"Martial weapons en medium armor; Combat Inspiration."}
    ],
    features:[
      C(1,"Spellcasting","CHA-spellcasting; zie de Spells-stap."),
      C(1,"Bardic Inspiration","Bonus action: geef een d6 (stijgt naar d8/d10/d12) aan een bondgenoot. Uses = CHA-mod per Short/Long Rest."),
      C(2,"Expertise","Kies 2 skills met proficiency: dubbele proficiency-bonus."),
      C(2,"Jack of All Trades","+½ PB op niet-proficiente ability-checks en Initiative."),
      C(5,"Font of Inspiration","Bardic Inspiration herstelt bij een Short Rest."),
      C(5,"Expertise (2 extra)","Kies 2 skills meer voor dubbele proficiency."),
      C(10,"Magical Secrets","Kies 2 spells uit élke klassenlijst."),
      C(10,"Superior Inspiration","Bij Initiative: herstel 1 Bardic Inspiration als je er 0 hebt."),
      C(18,"Words of Creation","2×/dag: verdubbel het effect van een Bard-spell (heal of schade).")
    ],
    choices:[
      {id:"exp1", label:"Expertise (2 skills)", type:"expertise", n:2, lvl:2, desc:"Kies 2 skills waar je Expertise krijgt."},
      {id:"exp2", label:"Expertise (2 skills, lvl 5)", type:"expertise", n:2, lvl:5, desc:"Kies nog 2 skills."},
      {id:"magical", label:"Magical Secrets (lvl 10)", type:"spellAny", n:2, lvl:10, desc:"2 spells uit eender welke klassenlijst."}
    ]
  },
  {
    id:"cleric", name:"Cleric", hd:8, saves:["wis","cha"],
    armor:["Light armor","Medium armor","Shields"], weapons:["Simple"], tools:[],
    skills:{n:2, from:["history","insight","medicine","persuasion","religion"]},
    gold:125, featLevels:[4,8,12,16,19],
    casting:{type:"full", ability:"wis", cantrips:[3,3,3,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5]},
    subclasses:[
      {name:"Life Domain", desc:"Disciple of Life: krachtiger healing; heavy armor proficiency."},
      {name:"Light Domain", desc:"Radiant cantrips; Warding Flare (blinding)."},
      {name:"Trickery Domain", desc:"Illusie en bedrog; Invoke Duplicity."},
      {name:"War Domain", desc:"Heavy armor en martial weapons; Divine Strike."}
    ],
    features:[
      C(1,"Spellcasting","WIS-spellcasting; zie de Spells-stap."),
      C(1,"Divine Order","Kies Protector of Scholar."),
      C(2,"Channel Divinity","2 uses (stijgen met level): Divine Spark + subclass-optie."),
      C(5,"Sear Undead","Channel Divinity: undead binnen 30 ft maken een WIS-save anders radiantschade."),
      C(7,"Blessed Strikes","Kies Divine Strike of Potent Spellcasting."),
      C(10,"Divine Intervention","1×/Long Rest: vraag je god om hulp."),
      C(14,"Improved Blessed Strikes","Divine Strike 2d8 of Potent +2d8."),
      C(19,"Greater Divine Intervention","Wish-achtig effect bij een succesvolle rol.")
    ],
    choices:[
      {id:"order", label:"Divine Order", type:"option", n:1, lvl:1, desc:"Kies je heilige roeping.",
       options:[["Protector","Martial wapens en heavy armor proficiency."],["Scholar","Extra skill-proficiency; ritual casting van Cleric-spells."]]},
      {id:"strikes", label:"Blessed Strikes", type:"option", n:1, lvl:7, desc:"Kies je gezegende aanpak.",
       options:[["Divine Strike","Extra radiant schade bij wapenaanvallen."],["Potent Spellcasting","+WIS-mod op Cleric-cantrip-schade."]]}
    ]
  },
  {
    id:"druid", name:"Druid", hd:8, saves:["int","wis"],
    armor:["Light armor","Medium armor","Shields"], weapons:["Simple"], tools:["Herbalism kit"],
    skills:{n:2, from:["arcana","animal","insight","medicine","nature","perception","religion","survival"]},
    gold:50, featLevels:[4,8,12,16,19],
    casting:{type:"full", ability:"wis", cantrips:[2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4]},
    subclasses:[
      {name:"Circle of the Land", desc:"Extra spells per landschap; natuur-mana."},
      {name:"Circle of the Moon", desc:"Krachtige Wild Shape; grote beestvormen."},
      {name:"Circle of the Sea", desc:"Storm- en zeemagie; wijdse schade."},
      {name:"Circle of the Stars", desc:"Stellaire vormen; boogschutter of healer-ster."}
    ],
    features:[
      C(1,"Spellcasting","WIS-spellcasting; zie de Spells-stap."),
      C(1,"Primal Order","Kies Magician of Warden."),
      C(1,"Wild Shape","Bonus action: verander in een beest. Uses = WIS-mod per Short/Long Rest."),
      C(2,"Wild Shape improvement","Water- en luchtbeesten; langer in vorm."),
      C(5,"Wild Resurgence","Wild Shape-uses kunnen spell slots worden (of andersom)."),
      C(7,"Elemental Fury","Kies Potent Spellcasting of Primal Strike."),
      C(15,"Beast Spells","Cast spells terwijl je in Wild Shape bent."),
      C(18,"Archdruid","Onbeperkt Wild Shape; Ageless Body.")
    ],
    choices:[
      {id:"order", label:"Primal Order", type:"option", n:1, lvl:1, desc:"Kies je primal rol.",
       options:[["Magician","Extra Druid cantrip; +WIS-mod op cantrip-schade."],["Warden","Heavy armor en martial wapens; +WIS-mod extra HP per level."]]},
      {id:"fury", label:"Elemental Fury", type:"option", n:1, lvl:7, desc:"Kies je elementaire kracht.",
       options:[["Potent Spellcasting","+WIS-mod op Druid-cantrip-schade."],["Primal Strike","Extra 1d8 elementaire schade bij wapenaanval in Wild Shape."]]}
    ]
  },
  {
    id:"fighter", name:"Fighter", hd:10, saves:["str","con"],
    armor:["Light armor","Medium armor","Heavy armor","Shields"], weapons:["Simple","Martial"], tools:[],
    skills:{n:2, from:["acrobatics","animal","athletics","history","insight","intimidation","persuasion","perception","survival"]},
    gold:155, featLevels:[4,6,8,12,14,16,19], masteryN:3,
    subclasses:[
      {name:"Battle Master", desc:"Superiority Dice en Maneuvers (tactische opties)."},
      {name:"Champion", desc:"Verbeterde kritieke hits; Remarkable Athlete."},
      {name:"Eldritch Knight", desc:"Wizard-spellcasting wisselend met wapenwerk."},
      {name:"Psi Warrior", desc:"Psionische krachten: push, zweven, bescherming."}
    ],
    features:[
      C(1,"Fighting Style","Kies een vechtstijl."),
      C(1,"Second Wind","Bonus action: herstel 1d10 + level HP. Uses stijgen; herstel bij Short Rest."),
      C(1,"Weapon Mastery","Mastery-eigenschap van 3 wapentypes (4 op lvl 10, 5 op lvl 16)."),
      C(2,"Action Surge","1×/Short Rest: nog een Action deze beurt."),
      C(2,"Tactical Mind","1× per Second Wind-gebruik: +1d10 op een mislukte ability-check."),
      C(5,"Extra Attack","Twee aanvallen (3 op lvl 11, 4 op lvl 20)."),
      C(5,"Tactical Shift","Na Second Wind: beweeg zonder opportunity attacks."),
      C(9,"Indomitable","Herrol een mislukte save. Uses stijgen."),
      C(13,"Studied Attacks","Na een gemiste aanval: Advantage op je volgende aanval op dat doelwit."),
      C(20,"Two Extra Attacks","Vier aanvallen per Attack-action.")
    ],
    choices:[
      {id:"fs", label:"Fighting Style", type:"fightingStyle", n:1, lvl:1, desc:"Kies je vechtstijl."},
      {id:"mastery", label:"Weapon Mastery (3 wapens)", type:"option", n:3, lvl:1, desc:"Kies 3 wapentypes.",
       options:[["Club (Topple)",""],["Dagger (Nick)",""],["Greatclub (Push)",""],["Handaxe (Cleave)",""],["Javelin (Slow)",""],["Light Hammer (Sap)",""],["Mace (Sap)",""],["Quarterstaff (Topple)",""],["Sickle (Nick)",""],["Spear (Sap)",""],["Battleaxe (Cleave)",""],["Flail (Sap)",""],["Glaive (Graze)",""],["Greataxe (Cleave)",""],["Greatsword (Graze)",""],["Halberd (Cleave)",""],["Lance (Topple)",""],["Longsword (Sap)",""],["Maul (Topple)",""],["Morningstar (Sap)",""],["Pike (Push)",""],["Warhammer (Push)",""],["Whip (Slow)",""],["Longbow (Vex)",""],["Shortbow (Vex)",""],["Light Crossbow (Vex)",""],["Heavy Crossbow (Push)",""]]}
    ],
    subclassChoices:{
      "Battle Master":[
        {id:"maneuvers", label:"Maneuvers (kies 3)", type:"option", n:3, lvl:3, desc:"Kies 3 maneuvers (d8 Superiority Dice, 4 uses).",
         options:[["Ambush",""],["Commander's Strike",""],["Disarming Attack",""],["Distracting Strike",""],["Evasive Footwork",""],["Feinting Attack",""],["Goading Attack",""],["Lunging Attack",""],["Maneuvering Attack",""],["Menacing Attack",""],["Parry",""],["Precision Attack",""],["Pushing Attack",""],["Rally",""],["Riposte",""],["Sweeping Attack",""],["Trip Attack",""]]},
        {id:"maneuvers2", label:"Maneuvers (kies 2, lvl 7)", type:"option", n:2, lvl:7, desc:"Kies 2 extra maneuvers.",
         options:[["Ambush",""],["Commander's Strike",""],["Disarming Attack",""],["Distracting Strike",""],["Evasive Footwork",""],["Feinting Attack",""],["Goading Attack",""],["Lunging Attack",""],["Maneuvering Attack",""],["Menacing Attack",""],["Parry",""],["Precision Attack",""],["Pushing Attack",""],["Rally",""],["Riposte",""],["Sweeping Attack",""],["Trip Attack",""]]}
      ],
      "Eldritch Knight":[
        {id:"cantrips", label:"EK Cantrips (2)", type:"cantrip", n:2, lvl:3, list:"w", desc:"Kies 2 Wizard-cantrips (INT)."},
        {id:"spells", label:"EK Spells (2, level 1)", type:"spell", n:2, lvl:3, list:"w", spellLevel:1, desc:"Kies 2 Wizard level-1 spells (abjuration/evocation aanbevolen)."}
      ]
    }
  },
  {
    id:"monk", name:"Monk", hd:8, saves:["str","dex"],
    armor:[], weapons:["Simple"], tools:["1 artisan tool of muziekinstrument"],
    skills:{n:2, from:["acrobatics","athletics","history","insight","religion","stealth"]},
    gold:12, featLevels:[4,8,12,16,19], masteryN:2,
    subclasses:[
      {name:"Warrior of Mercy", desc:"Hand of Harm / Hand of Healing."},
      {name:"Warrior of Shadow", desc:"Duisternis, teleportatie, schaduw-strikes."},
      {name:"Warrior of the Elements", desc:"Elementaire strikes: reikwijdte, push, elemental schade."},
      {name:"Warrior of the Open Hand", desc:"Push, Flip, Wholeness of Body."}
    ],
    features:[
      C(1,"Martial Arts","1d6 unarmed schade (stijgt naar d8/d10/d12); bonus-action Unarmed Strike na een Attack-action."),
      C(1,"Unarmored Defense","AC = 10 + DEX-mod + WIS-mod."),
      C(1,"Weapon Mastery","Mastery-eigenschap van 2 wapens."),
      C(2,"Monk's Focus","Focus Points = level. Flurry of Blows, Patient Defense, Step of the Wind."),
      C(2,"Unarmored Movement","+10 ft snelheid (stijgt met level)."),
      C(2,"Uncanny Metabolism","1×/Long Rest: herstel alle Focus + 1d8 + level HP bij Initiative."),
      C(3,"Deflect Attacks","Reactie: verminder schade met 1d10 + DEX-mod + level; bij 0: redirect."),
      C(5,"Extra Attack","Twee aanvallen per Attack-action."),
      C(5,"Stunning Strike","1 Focus: doelwit maakt CON-save anders Stunned."),
      C(6,"Empowered Strikes","Unarmed strikes kunnen force-schade doen."),
      C(7,"Evasion","Geen schade bij geslaagde DEX-saves, half bij missen."),
      C(10,"Heightened Focus","Verbeterde Flurry/Patient/Step-opties."),
      C(10,"Self-Restoration","Heal jezelf van poison/disease/charmed/frightened."),
      C(13,"Deflect Energy","Deflect werkt ook op energy-schade."),
      C(15,"Perfect Focus","Herstel Focus Points bij Initiative als je er te weinig hebt."),
      C(18,"Superior Defense","1 Focus: resistance tegen alle schade (behalve force)."),
      C(20,"Body and Mind","DEX en WIS +4 (max 30).")
    ],
    choices:[
      {id:"mastery", label:"Weapon Mastery (2 wapens)", type:"option", n:2, lvl:1, desc:"Kies 2 wapentypes.",
       options:[["Club (Topple)",""],["Dagger (Nick)",""],["Greatclub (Push)",""],["Handaxe (Cleave)",""],["Javelin (Slow)",""],["Light Hammer (Sap)",""],["Mace (Sap)",""],["Quarterstaff (Topple)",""],["Sickle (Nick)",""],["Spear (Sap)",""]]}
    ]
  },
  {
    id:"paladin", name:"Paladin", hd:10, saves:["wis","cha"],
    armor:["Light armor","Medium armor","Heavy armor","Shields"], weapons:["Simple","Martial"], tools:[],
    skills:{n:2, from:["athletics","insight","intimidation","medicine","persuasion","religion"]},
    gold:155, featLevels:[4,8,12,16,19], masteryN:2,
    casting:{type:"half", ability:"wis", cantrips:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},
    subclasses:[
      {name:"Oath of Devotion", desc:"Sacred Weapon; aura van zuiverheid."},
      {name:"Oath of Glory", desc:"Peerless Athlete; bolstering bondgenoten."},
      {name:"Oath of the Ancients", desc:"Nature's Wrath; aura van weerstand."},
      {name:"Oath of Vengeance", desc:"Vow of Enmity; achtervolging van vijanden."}
    ],
    features:[
      C(1,"Spellcasting","CHA-spellcasting (half caster); zie de Spells-stap."),
      C(1,"Lay On Hands","Heal-pool = 5 × level HP. Bonus action (1d8) of action (volledig)."),
      C(1,"Fighting Style","Kies een vechtstijl."),
      C(1,"Weapon Mastery","Mastery-eigenschap van 2 wapens."),
      C(2,"Paladin Smite","Divine Smite: +1d8 radiant bij een wapenhit (1× per beurt)."),
      C(3,"Channel Divinity","Subclass-Channel Divinity + Divine Sense."),
      C(5,"Extra Attack","Twee aanvallen per Attack-action."),
      C(5,"Fighting Style (2e)","Kies nog een vechtstijl."),
      C(6,"Aura of Protection","Bondgenoten binnen 10 ft krijgen +CHA-mod (min. 1) op saves."),
      C(9,"Abjure Foes","Bonus action: vijanden maken CHA-save anders Frightened en speed 0."),
      C(10,"Aura of Courage","Immuniteit tegen Frightened binnen je aura."),
      C(11,"Radiant Strikes","+1d8 radiant op unarmed- en wapenaanvallen."),
      C(14,"Restoring Touch","Lay On Channels healt ook conditions."),
      C(18,"Aura Expansion","Aura wordt 30 ft."),
      C(20,"Subclass Capstone","Krachtige subclass-capstone.")
    ],
    choices:[
      {id:"fs1", label:"Fighting Style", type:"fightingStyle", n:1, lvl:1, desc:"Kies je vechtstijl."},
      {id:"fs2", label:"Fighting Style (2e, lvl 5)", type:"fightingStyle", n:1, lvl:5, desc:"Kies nog een vechtstijl."},
      {id:"mastery", label:"Weapon Mastery (2 wapens)", type:"option", n:2, lvl:1, desc:"Kies 2 wapentypes.",
       options:[["Club (Topple)",""],["Dagger (Nick)",""],["Greatclub (Push)",""],["Handaxe (Cleave)",""],["Javelin (Slow)",""],["Light Hammer (Sap)",""],["Mace (Sap)",""],["Quarterstaff (Topple)",""],["Sickle (Nick)",""],["Spear (Sap)",""],["Battleaxe (Cleave)",""],["Flail (Sap)",""],["Glaive (Graze)",""],["Greataxe (Cleave)",""],["Greatsword (Graze)",""],["Halberd (Cleave)",""],["Lance (Topple)",""],["Longsword (Sap)",""],["Maul (Topple)",""],["Morningstar (Sap)",""],["Pike (Push)",""],["Warhammer (Push)",""],["Whip (Slow)",""],["Longbow (Vex)",""],["Shortbow (Vex)",""],["Light Crossbow (Vex)",""],["Heavy Crossbow (Push)",""]]}
    ]
  },
  {
    id:"ranger", name:"Ranger", hd:10, saves:["str","dex"],
    armor:["Light armor","Medium armor","Shields"], weapons:["Simple","Martial"], tools:[],
    skills:{n:3, from:["animal","athletics","insight","investigation","nature","perception","stealth","survival"]},
    gold:125, featLevels:[4,8,12,16,19], masteryN:2,
    casting:{type:"half", ability:"wis", cantrips:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},
    subclasses:[
      {name:"Beast Master", desc:"Primal Companion: een dierlijke bondgenoot."},
      {name:"Fey Wanderer", desc:"Feywild-charm en psychische schade."},
      {name:"Gloom Stalker", desc:"Duisternis-specialist; extra Initiative en eerste aanval."},
      {name:"Hunter", desc:"Tactici tegen groepen en grote vijanden."}
    ],
    features:[
      C(1,"Spellcasting","WIS-spellcasting (half caster); zie de Spells-stap."),
      C(1,"Favored Enemy","Je hebt Hunter's Mark altijd voorbereid; cast gratis 2× per Long Rest."),
      C(1,"Weapon Mastery","Mastery-eigenschap van 2 wapens."),
      C(2,"Deft Explorer","Expertise in 1 skill + 2 talen."),
      C(2,"Fighting Style","Kies een vechtstijl."),
      C(5,"Extra Attack","Twee aanvallen per Attack-action."),
      C(5,"Roving","+10 ft snelheid; klim- en zwemsnelheid gelijk aan je snelheid."),
      C(9,"Expertise","Expertise in 1 skill meer."),
      C(9,"Primal Awareness","Cast Detect Magic, Speak with Animals e.d. zonder slots."),
      C(10,"Nature's Veil","Bonus action: onzichtbaar tot je volgende aanval."),
      C(13,"Relentless Hunter","Snelheid niet verminderd door Difficult Terrain."),
      C(14,"Precise Hunter","Advantage op Initiative en bonus-aanvallen tegen gemarkeerde doelen."),
      C(18,"Feral Senses","Blindsight 30 ft."),
      C(20,"Foe Slayer","Extra schade tegen Hunter's Mark-doelen; herstel bij Initiative.")
    ],
    choices:[
      {id:"enemy", label:"Favored Enemy", type:"option", n:2, lvl:1, desc:"Kies 2 wezensoorten.",
       options:[["Aberrations",""],["Beasts",""],["Celestials",""],["Constructs",""],["Dragons",""],["Elementals",""],["Fey",""],["Fiends",""],["Giants",""],["Monstrosities",""],["Oozes",""],["Plants",""],["Undead",""]]},
      {id:"deft", label:"Deft Explorer (Expertise)", type:"expertise", n:1, lvl:2, desc:"Kies 1 skill voor Expertise."},
      {id:"fs", label:"Fighting Style", type:"fightingStyle", n:1, lvl:2, desc:"Kies je vechtstijl."},
      {id:"exp2", label:"Expertise (lvl 9)", type:"expertise", n:1, lvl:9, desc:"Kies nog 1 skill."},
      {id:"mastery", label:"Weapon Mastery (2 wapens)", type:"option", n:2, lvl:1, desc:"Kies 2 wapentypes.",
       options:[["Club (Topple)",""],["Dagger (Nick)",""],["Greatclub (Push)",""],["Handaxe (Cleave)",""],["Javelin (Slow)",""],["Light Hammer (Sap)",""],["Mace (Sap)",""],["Quarterstaff (Topple)",""],["Sickle (Nick)",""],["Spear (Sap)",""],["Battleaxe (Cleave)",""],["Flail (Sap)",""],["Glaive (Graze)",""],["Greataxe (Cleave)",""],["Greatsword (Graze)",""],["Halberd (Cleave)",""],["Lance (Topple)",""],["Longsword (Sap)",""],["Maul (Topple)",""],["Morningstar (Sap)",""],["Pike (Push)",""],["Warhammer (Push)",""],["Whip (Slow)",""],["Longbow (Vex)",""],["Shortbow (Vex)",""],["Light Crossbow (Vex)",""],["Heavy Crossbow (Push)",""]]}
    ]
  },
  {
    id:"rogue", name:"Rogue", hd:8, saves:["dex","int"],
    armor:["Light armor"], weapons:["Simple","Martial met Finesse"], tools:["Thieves' Tools","1 gaming of muziekinstrument"],
    skills:{n:4, from:"any"},
    gold:100, featLevels:[4,8,10,12,16,19], masteryN:2,
    subclasses:[
      {name:"Arcane Trickster", desc:"Wizard-illusie- en enchantment-magie + Mage Hand Legerdemain."},
      {name:"Assassin", desc:"Verrassingsaanvallen en dodelijke precisie."},
      {name:"Soulknife", desc:"Psychische mes-aanvallen zonder wapens; telepathie."},
      {name:"Thief", desc:"Fast Hands en Second-Story Work."}
    ],
    features:[
      C(1,"Expertise","Kies 2 skills: dubbele proficiency-bonus."),
      C(1,"Sneak Attack","1× per beurt: extra 1d6 schade (stijgt met level) met Advantage of bondgenoot naast het doelwit."),
      C(1,"Thieves' Cant","Lees geheime codes in gewone taal."),
      C(1,"Weapon Mastery","Mastery-eigenschap van 2 wapens."),
      C(2,"Cunning Action","Bonus action: Dash, Disengage of Hide."),
      C(2,"Steady Aim","Bonus action (staan): Advantage op je volgende DEX-aanval."),
      C(5,"Cunning Strike","Wissel Sneak Attack-dice in voor effecten: Trip, Poison, Withdraw, Push."),
      C(5,"Uncanny Dodge","Reactie: halveer schade van 1 zichtbare aanval."),
      C(6,"Expertise (2 extra)","Kies 2 skills meer."),
      C(7,"Evasion","Geen schade bij DEX-save-succes; half bij missen."),
      C(11,"Reliable Talent","Minimum 10 op de d20 bij proficiente checks."),
      C(14,"Devious Strikes","Cunning Strike-opties: Daze, Knock Out, Obscure."),
      C(15,"Slippery Mind","Proficiency in WIS- en CHA-saves."),
      C(18,"Elusive","Geen enkele aanval heeft Advantage op jou."),
      C(20,"Stroke of Luck","1×/Short Rest: maak een check een automatische 20.")
    ],
    choices:[
      {id:"exp1", label:"Expertise (2 skills)", type:"expertise", n:2, lvl:1, desc:"Kies 2 skills waar je Expertise krijgt."},
      {id:"exp2", label:"Expertise (2 skills, lvl 6)", type:"expertise", n:2, lvl:6, desc:"Kies nog 2 skills."},
      {id:"mastery", label:"Weapon Mastery (2 wapens)", type:"option", n:2, lvl:1, desc:"Kies 2 wapentypes.",
       options:[["Club (Topple)",""],["Dagger (Nick)",""],["Greatclub (Push)",""],["Handaxe (Cleave)",""],["Javelin (Slow)",""],["Light Hammer (Sap)",""],["Mace (Sap)",""],["Quarterstaff (Topple)",""],["Sickle (Nick)",""],["Spear (Sap)",""],["Battleaxe (Cleave)",""],["Flail (Sap)",""],["Glaive (Graze)",""],["Greataxe (Cleave)",""],["Greatsword (Graze)",""],["Halberd (Cleave)",""],["Lance (Topple)",""],["Longsword (Sap)",""],["Maul (Topple)",""],["Morningstar (Sap)",""],["Pike (Push)",""],["Warhammer (Push)",""],["Whip (Slow)",""],["Longbow (Vex)",""],["Shortbow (Vex)",""],["Light Crossbow (Vex)",""],["Heavy Crossbow (Push)",""]]}
    ],
    subclassChoices:{
      "Arcane Trickster":[
        {id:"cantrips", label:"AT Cantrips (2)", type:"cantrip", n:2, lvl:3, list:"w", desc:"Kies 2 Wizard-cantrips (INT); minstens 1 illusie/enchantment."},
        {id:"spells", label:"AT Spells (2, level 1)", type:"spell", n:2, lvl:3, list:"w", spellLevel:1, desc:"Kies 2 Wizard level-1 spells; minstens 1 enchantment/illusie."}
      ]
    }
  },
  {
    id:"sorcerer", name:"Sorcerer", hd:6, saves:["con","cha"],
    armor:[], weapons:["Dagger","Dart","Light Crossbow","Quarterstaff","Sling"], tools:[],
    skills:{n:2, from:["arcana","deception","insight","intimidation","persuasion","religion"]},
    gold:75, featLevels:[4,8,12,16,19],
    casting:{type:"full", ability:"cha", cantrips:[4,4,4,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6]},
    subclasses:[
      {name:"Aberrant Sorcery", desc:"Psionische krachten; telepathie."},
      {name:"Clockwork Sorcery", desc:"Orde en machinerie; Balance Point."},
      {name:"Draconic Sorcery", desc:"Draakbloed; extra HP, AC en elementaire krachten."},
      {name:"Wild Magic Sorcery", desc:"Chaos; wild surges; Tides of Chaos."}
    ],
    features:[
      C(1,"Spellcasting","CHA-spellcasting; zie de Spells-stap."),
      C(1,"Innate Sorcery","Bonus action: 1 min, +1 spell save DC en spell attack. 2× per Long Rest."),
      C(2,"Font of Magic","Sorcery Points = level: herstel spell slots of maak points van slots."),
      C(2,"Metamagic","Kies 2 Metamagic-opties (3 op lvl 10)."),
      C(5,"Sorcerous Restoration","Herstel Sorcery Points bij een Short Rest."),
      C(10,"Metamagic +1","Kies 1 extra Metamagic-optie."),
      C(20,"Arcane Apotheosis","1×/Long Rest: 1 min onbeperkt Sorcery Points en gratis Innate Sorcery.")
    ],
    choices:[
      {id:"meta1", label:"Metamagic (2 opties)", type:"metamagic", n:2, lvl:2, desc:"Kies 2 Metamagic-opties.",
       options:[["Careful Spell","Bondgenoten slaan de save automatisch"],["Distant Spell","Dubbel bereik / touch via 30 ft"],["Empowered Spell","Herrol spell-dice (aantal = CHA-mod)"],["Extended Spell","Dubbele duur"],["Heightened Spell","Doelwit heeft disadvantage op de save"],["Quickened Spell","Cast als bonus action"],["Seeking Spell","Negeren van cover"],["Subtle Spell","Geen somatische/verbal componenten"],["Transmuted Spell","Wijzig het schadetype"],["Twinned Spell","Twee doelen"]]},
      {id:"meta2", label:"Metamagic (1 extra, lvl 10)", type:"metamagic", n:1, lvl:10, desc:"Kies 1 extra Metamagic-optie.",
       options:[["Careful Spell",""],["Distant Spell",""],["Empowered Spell",""],["Extended Spell",""],["Heightened Spell",""],["Quickened Spell",""],["Seeking Spell",""],["Subtle Spell",""],["Transmuted Spell",""],["Twinned Spell",""]]}
    ]
  },
  {
    id:"warlock", name:"Warlock", hd:8, saves:["wis","cha"],
    armor:["Light armor"], weapons:["Simple"], tools:[],
    skills:{n:2, from:["arcana","deception","history","intimidation","investigation","nature","religion"]},
    gold:100, featLevels:[4,8,12,16,19],
    casting:{type:"pact", ability:"cha", cantrips:[2,3,3,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5]},
    subclasses:[
      {name:"Archfey Patron", desc:"Feywild: mist-stappen, charm, illusie."},
      {name:"Celestial Patron", desc:"Hemelse patron: healing en radiant magie."},
      {name:"Fiend Patron", desc:"Hel: temp HP, vuur, Dark One's Blessing."},
      {name:"Great Old One Patron", desc:"Cosmische horreur: telepathie, psychische magie."}
    ],
    features:[
      C(1,"Pact Magic","CHA-spellcasting (pact magic): weinig slots, altijd op max level."),
      C(1,"Eldritch Invocations","Kies 1 Invocation (meer op latere levels)."),
      C(2,"Magical Cunning","1×/Long Rest: herstel de helft van je Pact Magic-slots."),
      C(3,"Otherworldly Patron","Kies je patron; features op 3/6/10/14."),
      C(11,"Mystic Arcanum (6th)","Kies een 6th-level spell (1×/dag, geen slot)."),
      C(13,"Mystic Arcanum (7th)","Kies een 7th-level spell (1×/dag)."),
      C(15,"Mystic Arcanum (8th)","Kies een 8th-level spell (1×/dag)."),
      C(17,"Mystic Arcanum (9th)","Kies een 9th-level spell (1×/dag)."),
      C(20,"Eldritch Master","1×/Long Rest: vraag je patron om alle slots terug.")
    ],
    choices:[
      {id:"inv1", label:"Eldritch Invocation (lvl 1)", type:"invocation", n:1, lvl:1, desc:"Kies 1 Invocation."},
      {id:"inv2", label:"Eldritch Invocation (lvl 2)", type:"invocation", n:1, lvl:2, desc:"Kies nog 1 (totaal 2)."},
      {id:"inv3", label:"Eldritch Invocation (lvl 5)", type:"invocation", n:1, lvl:5, desc:"Kies nog 1 (totaal 3)."},
      {id:"inv4", label:"Eldritch Invocation (lvl 7)", type:"invocation", n:1, lvl:7, desc:"Kies nog 1 (totaal 4)."},
      {id:"inv5", label:"Eldritch Invocation (lvl 9)", type:"invocation", n:1, lvl:9, desc:"Kies nog 1 (totaal 5)."},
      {id:"inv6", label:"Eldritch Invocation (lvl 12)", type:"invocation", n:1, lvl:12, desc:"Kies nog 1 (totaal 6)."},
      {id:"inv7", label:"Eldritch Invocation (lvl 15)", type:"invocation", n:1, lvl:15, desc:"Kies nog 1 (totaal 7)."},
      {id:"inv8", label:"Eldritch Invocation (lvl 18)", type:"invocation", n:1, lvl:18, desc:"Kies nog 1 (totaal 8)."}
    ]
  },
  {
    id:"wizard", name:"Wizard", hd:6, saves:["int","wis"],
    armor:[], weapons:["Dagger","Dart","Light Crossbow","Quarterstaff","Sling"], tools:[],
    skills:{n:2, from:["arcana","history","insight","investigation","medicine","nature","religion"]},
    gold:100, featLevels:[4,8,12,16,19],
    casting:{type:"full", ability:"int", cantrips:[3,3,3,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5]},
    subclasses:[
      {name:"School of Abjuration", desc:"Beschermingsmagie; Arcane Ward."},
      {name:"School of Divination", desc:"Portents: vervang rolls; profetische visioenen."},
      {name:"School of Evocation", desc:"Sculpt Spells: bondgenoten blijven ongedeerd."},
      {name:"School of Illusion", desc:"Krachtige illusies; Improved Minor Illusion."}
    ],
    features:[
      C(1,"Spellcasting","INT-spellcasting; zie de Spells-stap."),
      C(1,"Ritual Adept","Cast Wizard-spells als ritual zonder ze voorbereid te hebben."),
      C(1,"Arcane Recovery","Herstel spell slots (totaal level/2, max slot level 5) bij een Short Rest."),
      C(3,"School of Magic","Kies je school; features op 3/6/10/14."),
      C(18,"Memorize Spell","Wissel na een Short Rest één voorbereide spell om.")
    ],
    choices:[]
  }
];
