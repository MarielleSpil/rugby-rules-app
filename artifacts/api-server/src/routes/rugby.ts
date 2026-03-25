import { Router, type IRouter } from "express";
import {
  GetCategoriesResponse,
  GetRulesResponse,
  GetRulesResponseItem,
  GetRulesQueryParams,
  ChatAboutRugbyBody,
  ChatAboutRugbyResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const categories = [
  {
    id: "tackle",
    name: "Tackle",
    description: "Rules governing how a ball-carrier can be brought to ground",
    icon: "🤝",
    ruleCount: 6,
  },
  {
    id: "scrum",
    name: "Scrum",
    description: "Rules governing the formation and engagement of scrums",
    icon: "⚙️",
    ruleCount: 8,
  },
  {
    id: "lineout",
    name: "Line-out",
    description: "Rules for throwing the ball back into play from touch",
    icon: "📏",
    ruleCount: 7,
  },
  {
    id: "offside",
    name: "Offside",
    description: "Rules determining when a player is in an illegal position",
    icon: "⚠️",
    ruleCount: 5,
  },
  {
    id: "foulplay",
    name: "Foul play",
    description: "Actions that are against the laws and the spirit of the game",
    icon: "🟥",
    ruleCount: 6,
  },
];

const rules = [
  // Scrum rules
  {
    id: "scrum-1",
    title: "Scrum formation",
    summary: "Eight players from each team bind together to form a scrum.",
    fullText:
      "A scrum is formed by eight players from each team binding together. The front row of each team consists of two props and a hooker. The second row consists of two locks and two flankers. The number eight is at the rear.",
    category: "scrum",
    lawReference: "Law 19",
    relatedLaws: ["Law 19.1", "Law 19.2"],
  },
  {
    id: "scrum-2",
    title: "Scrum engagement",
    summary:
      "The sequence 'crouch, bind, set' is used to safely engage a scrum.",
    fullText:
      "The referee calls 'crouch' and the two front rows crouch. The referee then calls 'bind' and each prop binds on the back or side of the opponent's jersey. The referee calls 'set' and the two front rows engage.",
    category: "scrum",
    lawReference: "Law 19.3",
    relatedLaws: ["Law 19.3", "Law 19.4"],
  },
  {
    id: "scrum-3",
    title: "Ball in scrum",
    summary: "The scrum-half must put the ball into the scrum straight.",
    fullText:
      "The scrum-half must put the ball into the scrum from the side of the scrum. The ball must be put in without delay. The scrum-half must put the ball in straight along the middle line, so that it first touches the ground immediately beyond the width of the nearer prop's shoulders.",
    category: "scrum",
    lawReference: "Law 19.7",
    relatedLaws: ["Law 19.7", "Law 19.8"],
  },
  {
    id: "scrum-4",
    title: "Hooking the ball",
    summary: "The hooker may use either foot to hook the ball in a scrum.",
    fullText:
      "As soon as the ball touches the ground in the tunnel, either hooker may use either foot to hook the ball. The scrum must not be wheeled more than 45 degrees from the original line of engagement.",
    category: "scrum",
    lawReference: "Law 19.9",
    relatedLaws: ["Law 19.9", "Law 19.10"],
  },
  {
    id: "scrum-5",
    title: "Scrum collapse",
    summary:
      "Intentionally collapsing a scrum is dangerous play and a penalty offence.",
    fullText:
      "A player must not intentionally collapse a scrum. This is dangerous play. Penalty: Penalty kick at the place of infringement.",
    category: "scrum",
    lawReference: "Law 19.11",
    relatedLaws: ["Law 19.11", "Law 9.11"],
  },
  {
    id: "scrum-6",
    title: "Scrum position",
    summary:
      "Scrums take place at the location of the infringement or stoppage.",
    fullText:
      "A scrum takes place in the field of play, at least 5 metres from the touchline and 5 metres from the goal line. The offside lines for a scrum are defined by the rear feet of each scrum.",
    category: "scrum",
    lawReference: "Law 19.5",
    relatedLaws: ["Law 19.5", "Law 19.6"],
  },
  {
    id: "scrum-7",
    title: "Flanker binding",
    summary: "Flankers must bind correctly on the locks during a scrum.",
    fullText:
      "A flanker must bind on a lock's jersey or shorts with the whole arm from fingertip to armpit encircling the body. The flanker may bind on the lock's body below the armpit and above the hips.",
    category: "scrum",
    lawReference: "Law 19.2",
    relatedLaws: ["Law 19.2"],
  },
  {
    id: "scrum-8",
    title: "Number eight position",
    summary:
      "The number eight must bind on both locks throughout the entire scrum.",
    fullText:
      "The number eight must bind with both arms along the hips of both locks, with the head between the two locks. The number eight must maintain this bind throughout the scrum.",
    category: "scrum",
    lawReference: "Law 19.2",
    relatedLaws: ["Law 19.2"],
  },

  // Line-out rules
  {
    id: "lineout-1",
    title: "When a line-out occurs",
    summary: "A line-out is formed when the ball goes into touch.",
    fullText:
      "A line-out takes place when the ball is thrown in from touch. A minimum of two players from each team must participate in a line-out.",
    category: "lineout",
    lawReference: "Law 18",
    relatedLaws: ["Law 18.1", "Law 18.2"],
  },
  {
    id: "lineout-2",
    title: "Throwing in the ball",
    summary: "The team whose player last touched the ball before it went into touch throws in.",
    fullText:
      "The team that did not kick, knock on, or carry the ball into touch throws the ball in at the line-out. The ball must be thrown in straight down the middle of the line-out. It must travel at least 5 metres.",
    category: "lineout",
    lawReference: "Law 18.6",
    relatedLaws: ["Law 18.6", "Law 18.7"],
  },
  {
    id: "lineout-3",
    title: "Lifting and supporting",
    summary: "Players may be lifted or supported to catch the ball in a line-out.",
    fullText:
      "Players may be lifted or supported by team-mates in a line-out. A player who is lifted or supported must be lowered to the ground safely before or after the ball is won. Players must not use the opposing team to support themselves.",
    category: "lineout",
    lawReference: "Law 18.10",
    relatedLaws: ["Law 18.10", "Law 18.11"],
  },
  {
    id: "lineout-4",
    title: "Line-out offside",
    summary: "Players not participating in the line-out must remain behind the line of touch.",
    fullText:
      "Players who are not in the line-out must remain at least 10 metres behind the line of touch, or behind their own goal line if that is less than 10 metres from the line of touch. The scrum-half who is not throwing in must stand within 5 metres of the line of touch.",
    category: "lineout",
    lawReference: "Law 18.13",
    relatedLaws: ["Law 18.13"],
  },
  {
    id: "lineout-5",
    title: "Peeling off",
    summary: "A player may leave the line-out to receive the ball.",
    fullText:
      "A line-out player who moves to catch a ball thrown beyond them must do so in a way that does not obstruct an opponent. A player who peels off from the line-out may receive a pass.",
    category: "lineout",
    lawReference: "Law 18.12",
    relatedLaws: ["Law 18.12"],
  },
  {
    id: "lineout-6",
    title: "Maul from line-out",
    summary: "A maul may be formed from a line-out.",
    fullText:
      "A maul may be formed from a line-out. The line-out ends when the ball has left the line-out or when the ball or ball-carrier leaves the line-out, or when a ruck or maul is formed.",
    category: "lineout",
    lawReference: "Law 18.14",
    relatedLaws: ["Law 18.14", "Law 16"],
  },
  {
    id: "lineout-7",
    title: "Quick throw-in",
    summary: "A player may take a quick throw-in without forming a line-out.",
    fullText:
      "A quick throw-in may be taken by any back of the team entitled to throw in. The same ball that went into touch must be used. No other player may have touched the ball since it went into touch.",
    category: "lineout",
    lawReference: "Law 18.3",
    relatedLaws: ["Law 18.3", "Law 18.4"],
  },

  // Tackle rules
  {
    id: "tackle-1",
    title: "What is a tackle",
    summary:
      "A tackle occurs when the ball-carrier is held and brought to ground by an opponent.",
    fullText:
      "A tackle occurs when the ball-carrier is held by one or more opponents and is brought to ground, i.e. has one or both knees on the ground, is sitting on the ground, or is on top of another player who is on the ground.",
    category: "tackle",
    lawReference: "Law 14",
    relatedLaws: ["Law 14.1"],
  },
  {
    id: "tackle-2",
    title: "Ball-carrier duties",
    summary: "A tackled player must immediately release the ball.",
    fullText:
      "A tackled player must immediately make the ball available. They must not lie on, over, or near the ball in a way that prevents opponents gaining possession. The tackled player must move away from the ball or get up.",
    category: "tackle",
    lawReference: "Law 14.2",
    relatedLaws: ["Law 14.2", "Law 14.3"],
  },
  {
    id: "tackle-3",
    title: "Tackler duties",
    summary: "The tackler must release the ball-carrier and move away immediately.",
    fullText:
      "A tackler must immediately release the ball-carrier after making the tackle, and must get up or move away from the ball-carrier and the ball immediately. The tackler must not prevent the tackled player from releasing the ball.",
    category: "tackle",
    lawReference: "Law 14.4",
    relatedLaws: ["Law 14.4", "Law 14.5"],
  },
  {
    id: "tackle-4",
    title: "Other players at a tackle",
    summary: "Players coming to the tackle must be on their feet.",
    fullText:
      "Any player coming to play the ball at a tackle must be on their feet. They must approach from their own side of the tackle or from behind the ball. Players must not fall on or over the ball-carrier.",
    category: "tackle",
    lawReference: "Law 14.6",
    relatedLaws: ["Law 14.6", "Law 14.7"],
  },
  {
    id: "tackle-5",
    title: "Ruck from tackle",
    summary: "A ruck may form after a tackle.",
    fullText:
      "After a tackle, a ruck may form naturally. Once a ruck has formed, players must not handle the ball. Players joining a ruck must have their head and shoulders no lower than their hips.",
    category: "tackle",
    lawReference: "Law 15",
    relatedLaws: ["Law 15.1", "Law 15.2"],
  },
  {
    id: "tackle-6",
    title: "High tackle",
    summary: "Tackling a player above the line of the shoulders is illegal.",
    fullText:
      "A player must not tackle or attempt to tackle an opponent above the line of the shoulders. This is dangerous play. Penalty: Penalty kick. Repeated or dangerous high tackles may result in a yellow or red card.",
    category: "tackle",
    lawReference: "Law 9.13",
    relatedLaws: ["Law 9.13", "Law 9.14"],
  },

  // Offside rules
  {
    id: "offside-1",
    title: "General offside rule",
    summary: "A player is offside if they are in front of their team-mate who last played the ball.",
    fullText:
      "A player is in an offside position if that player is in front of a team-mate who is carrying the ball or who last played it. Being in an offside position is not an offence in itself, but an offside player must not interfere with play.",
    category: "offside",
    lawReference: "Law 10",
    relatedLaws: ["Law 10.1", "Law 10.2"],
  },
  {
    id: "offside-2",
    title: "Offside at ruck or maul",
    summary: "Players must be behind the hindmost foot of their team at a ruck or maul.",
    fullText:
      "At a ruck or maul, the offside line for each team is parallel to the goal line and passes through the hindmost point of the hindmost player of that team in the ruck or maul. Players must not join from the side.",
    category: "offside",
    lawReference: "Law 15.8",
    relatedLaws: ["Law 15.8", "Law 16.8"],
  },
  {
    id: "offside-3",
    title: "Offside at scrum",
    summary: "Players not in the scrum must stay behind the hindmost foot of their scrum.",
    fullText:
      "At a scrum, all non-scrum players on the defending team must be behind the hindmost foot of their own scrum. All non-scrum players on the attacking team must be behind the ball or behind the hindmost foot of the attacking scrum.",
    category: "offside",
    lawReference: "Law 19.17",
    relatedLaws: ["Law 19.17", "Law 19.18"],
  },
  {
    id: "offside-4",
    title: "Offside in general play",
    summary: "A player in front of the kicker is offside and must not play the ball.",
    fullText:
      "When a player kicks the ball in general play, any team-mate who is in front of the kicker is in an offside position. Such a player must not participate in the game until put onside. A player is put onside when the kicker or another onside team-mate runs in front of them.",
    category: "offside",
    lawReference: "Law 10.1",
    relatedLaws: ["Law 10.1", "Law 10.3"],
  },
  {
    id: "offside-5",
    title: "Penalty for offside",
    summary: "Intentional offside results in a penalty kick.",
    fullText:
      "When a player commits an offside offence, the opposing team is awarded a penalty kick at the place of the offence. If the offence occurred within the in-goal, the penalty kick is awarded at the 5 metre line in line with the place of the offence.",
    category: "offside",
    lawReference: "Law 10.4",
    relatedLaws: ["Law 10.4"],
  },

  // Foul play rules
  {
    id: "foulplay-1",
    title: "What is foul play",
    summary: "Foul play is any action that is contrary to the letter and spirit of the laws.",
    fullText:
      "Foul play is anything a player does within the playing enclosure that is against the letter and spirit of the laws of the game. It includes obstruction, unfair play, repeated infringements, dangerous play, and misconduct. Foul play must not occur.",
    category: "foulplay",
    lawReference: "Law 9",
    relatedLaws: ["Law 9.1"],
  },
  {
    id: "foulplay-2",
    title: "High tackle",
    summary: "Tackling a player above the line of the shoulders is illegal and dangerous.",
    fullText:
      "A player must not tackle or attempt to tackle an opponent above the line of the shoulders even if the tackle starts below the line of the shoulders. A player must not charge or knock an opponent except in the act of tackling or attempting to tackle. Penalty: Penalty kick.",
    category: "foulplay",
    lawReference: "Law 9.13",
    relatedLaws: ["Law 9.13", "Law 9.14"],
  },
  {
    id: "foulplay-3",
    title: "Dangerous play in a ruck or maul",
    summary: "Players must not stamp, kick, or trample on opponents in a ruck or maul.",
    fullText:
      "A player must not stamp on, kick, or trample on an opponent in a ruck or maul. A player must not charge into a ruck or maul without binding with at least one arm. Players must not collapse a ruck or maul intentionally. Penalty: Penalty kick.",
    category: "foulplay",
    lawReference: "Law 9.20",
    relatedLaws: ["Law 9.20", "Law 9.21"],
  },
  {
    id: "foulplay-4",
    title: "Striking",
    summary: "Players must not strike opponents with fist, hand, arm, or head.",
    fullText:
      "A player must not strike, punch, or kick an opponent. A player must not headbutt an opponent. A player must not bite an opponent. Sanctions: Yellow card (sin-bin) or red card (dismissal) depending on severity.",
    category: "foulplay",
    lawReference: "Law 9.12",
    relatedLaws: ["Law 9.12"],
  },
  {
    id: "foulplay-5",
    title: "Obstruction",
    summary: "Players must not obstruct opponents who do not have the ball.",
    fullText:
      "A player must not intentionally obstruct or interfere with an opponent who does not have the ball. A player must not charge or push an opponent except in a tackle or when legally competing for the ball. Penalty: Penalty kick.",
    category: "foulplay",
    lawReference: "Law 9.8",
    relatedLaws: ["Law 9.8", "Law 9.9"],
  },
  {
    id: "foulplay-6",
    title: "Yellow and red cards",
    summary: "Referees may issue yellow or red cards for foul play.",
    fullText:
      "A yellow card means a player is temporarily suspended and must leave the field for 10 minutes (sin-bin). A red card means the player is permanently excluded from the match. Cards may be issued for dangerous play, repeated infringements, or misconduct.",
    category: "foulplay",
    lawReference: "Law 9.22",
    relatedLaws: ["Law 9.22", "Law 9.23"],
  },
];

const ruleDetails: Record<string, { simpleExplanation: string; examples: string[] }> = {
  "scrum-1": {
    simpleExplanation: "Acht spelers van elk team vormen samen een scrum door gebonden samen te drukken. Het doel is om de bal te veroveren.",
    examples: [
      "Bij een fout gooit de scrumhalf de bal in de tunnel — wie haalt de bal eruit?",
      "De voorhoede bestaat uit twee props en een hooker, gebonden aan de tweede rij.",
      "Een speler die de bind verbreekt vóór het signaal geeft een overtreding.",
    ],
  },
  "scrum-2": {
    simpleExplanation: "De scheidsrechter gebruikt de commando's 'crouch, bind, set' om de scrum veilig en gecontroleerd te laten beginnen.",
    examples: [
      "Bij 'crouch' zakken beide voorhoedes door de knieën en staan ze recht tegenover elkaar.",
      "Bij 'bind' pakt elke prop de tegenstander vast aan zijn rug of zij — niet aan zijn kraag.",
      "Pas bij 'set' duwt de scrum echt — te vroeg duwen is een overtreding.",
    ],
  },
  "scrum-3": {
    simpleExplanation: "De scrumhalf moet de bal recht over het midden van de tunnel gooien — een scheve ingooi geeft de tegenstander een scrum.",
    examples: [
      "De scrumhalf gooit de bal scheef richting zijn eigen hooker — penalty voor de tegenstander.",
      "De bal moet voorbij de breedte van de dichtstbijzijnde prop de grond raken.",
      "Een vertraagde ingooi zonder reden is ook een overtreding.",
    ],
  },
  "scrum-4": {
    simpleExplanation: "Zodra de bal de grond raakt in de tunnel, mag de hooker hem met beide voeten wegschieten om de bal te veroveren.",
    examples: [
      "De hooker schiet de bal met zijn hak door de tunnel — zijn ploeg wint possession.",
      "De scrum mag niet meer dan 45 graden draaien — anders geeft de scheidsrechter een scrum.",
      "Beide hookers mogen proberen te hakken — het is een directe strijd.",
    ],
  },
  "scrum-5": {
    simpleExplanation: "Opzettelijk een scrum laten inzakken is gevaarlijk en geeft altijd een penalty. Herhaling leidt tot een gele kaart.",
    examples: [
      "Een prop zakt door zijn knieën om de druk te ontwijken — penalty.",
      "Een onopzettelijke val is geen overtreding maar de scheidsrechter let op herhaling.",
      "Bij gevaarlijk inzakken kan de scheidsrechter direct een gele kaart geven.",
    ],
  },
  "scrum-6": {
    simpleExplanation: "Scrums worden altijd op het speelveld gehouden, minimaal 5 meter van de zijlijn en de doellijn.",
    examples: [
      "Een scrum vlak bij de doellijn vindt op de 5-meterlijn plaats.",
      "De buitenspellijn voor niet-scrummende spelers is de achterste voet van de scrum.",
      "Een scrum te dicht bij touch wordt verplaatst naar 5 meter van de lijn.",
    ],
  },
  "scrum-7": {
    simpleExplanation: "Een flanker moet met zijn hele arm — van vingertop tot oksel — om het lichaam van de lock gebonden zijn.",
    examples: [
      "Losse binding door een flanker geeft de tegenstander een vrije schop.",
      "Een flanker mag niet alleen met de vingers vasthouden — de hele arm moet er omheen.",
      "Correcte binding maakt de scrum stabieler en sterker.",
    ],
  },
  "scrum-8": {
    simpleExplanation: "De nummer acht staat achteraan en moet met beide armen gebonden zijn aan de twee locks gedurende de hele scrum.",
    examples: [
      "De nummer acht staat tussen de twee locks in, met het hoofd ertussen.",
      "Een losse bind door de nummer acht verzwakt de scrum en is een overtreding.",
      "De nummer acht mag de bal vanuit de scrum oppakken zodra de bal achter de scrum is.",
    ],
  },
  "lineout-1": {
    simpleExplanation: "Elke keer als de bal over de zijlijn gaat, wordt een line-out gevormd. Minimaal twee spelers per ploeg moeten deelnemen.",
    examples: [
      "De bal gaat over de zijlijn — beide ploegen stellen zich op voor de line-out.",
      "Een ploeg kan kiezen om met slechts twee spelers in de line-out te spelen.",
      "De positie van de line-out is altijd waar de bal de lijn is overgegaan.",
    ],
  },
  "lineout-2": {
    simpleExplanation: "Het team dat de bal niet in touch heeft gespeeld, mag ingooien. De ingooi moet recht over het midden gaan.",
    examples: [
      "Team A schopt de bal in touch — team B gooit in.",
      "Een scheefgegooide ingooi geeft de tegenstander een scrum op het middelpunt van de line-out.",
      "De bal moet minimaal 5 meter afleggen voordat hij mag worden gevangen.",
    ],
  },
  "lineout-3": {
    simpleExplanation: "Spelers mogen worden opgetild om de ingooi te vangen, maar moeten daarna veilig worden neergelaten.",
    examples: [
      "De jumper wordt door twee lifters opgetild en vangt de bal boven het hoofd.",
      "Na het vangen moet de jumper veilig worden neergelaten — hem laten vallen is gevaarlijk spel.",
      "Je mag je niet aan een tegenstander vasthouden tijdens het liften.",
    ],
  },
  "lineout-4": {
    simpleExplanation: "Spelers die niet aan de line-out deelnemen, moeten minimaal 10 meter achter de ingooplijn staan.",
    examples: [
      "Backs die te dicht op de line-out staan worden teruggestuurd — dat is buitenspel.",
      "De niet-gooiende scrumhalf mag binnen 5 meter van de lijn staan.",
      "Te vroeg doorlopen als buitenspeler geeft een penalty.",
    ],
  },
  "lineout-5": {
    simpleExplanation: "Een line-outspeler mag weglopen om een pass te ontvangen, maar mag daarbij geen tegenstander blokkeren.",
    examples: [
      "Een flanker 'peelt' af van de line-out en ontvangt een pass van de jumper.",
      "De speler mag niet voor een verdediger springen om hem af te houden.",
      "Een goed getimede peel-off leidt vaak tot een aanvallende maul.",
    ],
  },
  "lineout-6": {
    simpleExplanation: "Vanuit een line-out kan direct een maul worden gevormd als meerdere spelers de bal-drager omringen.",
    examples: [
      "De jumper vangt de bal en zijn ploeggenoten binden direct aan — maul gevormd.",
      "De verdediging moet de maul proberen te stoppen door spelers te binden.",
      "De line-out eindigt officieel zodra de bal de line-outzone verlaat.",
    ],
  },
  "lineout-7": {
    simpleExplanation: "Een speler mag snel ingooien zonder line-out te vormen, maar alleen met de originele bal en als niemand hem heeft aangeraakt.",
    examples: [
      "Een vleugel raapt de bal snel op en gooit in — de tegenstander staat nog niet klaar.",
      "Als de bal door iemand anders is aangeraakt na touch, is een snelle ingooi niet meer toegestaan.",
      "Een snelle ingooi kan naar voren of achteren worden gegooid.",
    ],
  },
  "tackle-1": {
    simpleExplanation: "Een tackle is wanneer de drager door een tegenstander wordt vastgehouden en op de grond terechtkomt — beide knieën, zitten of op een andere speler.",
    examples: [
      "Een speler wordt vastgehouden en valt op zijn knieën — tackle, bal moet los.",
      "Alleen maar vasthouden zonder te vallen is geen tackle — het spel gaat door.",
      "Een speler die valt zonder contact van de tegenstander is niet getackeld.",
    ],
  },
  "tackle-2": {
    simpleExplanation: "De getackelde speler moet de bal direct loslaten en er vandaan bewegen — op de bal blijven liggen is altijd een overtreding.",
    examples: [
      "Speler wordt getackeld en laat de bal direct los — het spel gaat snel door.",
      "Op de bal blijven liggen na de tackle geeft de tegenstander een penalty.",
      "De drager moet wegrollen van de bal zodra hij op de grond ligt.",
    ],
  },
  "tackle-3": {
    simpleExplanation: "De tackler moet de drager direct loslaten na de tackle en van de bal wegmaken voordat hij de bal mag spelen.",
    examples: [
      "De tackler gaat na de tackle op de bal liggen — penalty voor de tegenstander.",
      "De tackler staat direct op en kan nu legaal de bal pakken.",
      "Op de drager blijven liggen is gevaarlijk spel en geeft een penalty.",
    ],
  },
  "tackle-4": {
    simpleExplanation: "Spelers die naar de tackle toekomen, moeten op hun benen staan en van hun eigen kant naderen.",
    examples: [
      "Een speler duikt over de tackler heen op de bal — overtreding.",
      "Spelers moeten van achter de bal of van hun eigen kant naderen.",
      "Vallen op de tackler of drager zonder tackeling is gevaarlijk spel.",
    ],
  },
  "tackle-5": {
    simpleExplanation: "Na een tackle kan direct een ruck ontstaan als spelers van beide ploegen in contact komen over de bal op de grond.",
    examples: [
      "De baldrager valt, ploeggenoten gaan er overheen staan — ruck gevormd.",
      "Zodra de ruck is gevormd, mag de bal niet meer met de handen worden gepakt.",
      "Een ruck vereist spelers van beide ploegen in contact over de bal.",
    ],
  },
  "tackle-6": {
    simpleExplanation: "Een tackle boven de schouderlijn van de drager is altijd verboden en wordt bestraft met een penalty of kaart.",
    examples: [
      "Een verdediger gaat te hoog in en raakt de nek van de drager — penalty, mogelijk kaart.",
      "Een tackle die laag begint maar omhoogschiet naar de nek telt ook als hoge tackle.",
      "Ernstige of herhaalde hoge tackles leiden tot een gele of rode kaart.",
    ],
  },
  "offside-1": {
    simpleExplanation: "Een speler is buitenspel als hij vóór de ploeggenoot staat die de bal als laatste speelde. Buitenspel staan is pas strafbaar als je het spel beïnvloedt.",
    examples: [
      "Speler A schopt de bal — speler B staat voor hem en loopt naar de bal: buitenspel.",
      "Buitenspel staan vlak achter je eigen doellijn terwijl de tegenstander de bal heeft is geen overtreding.",
      "Een tegenstander die de bal 5 meter loopt zet buitenspelstaande spelers binnenpel.",
    ],
  },
  "offside-2": {
    simpleExplanation: "Bij een ruck of maul is de buitenspellijn de achterste voet van je achterste teamgenoot in het gedrang.",
    examples: [
      "Verdedigers die naast de ruck gaan staan zonder in te gaan — buitenspel.",
      "De scrumhalf loopt om de ruck heen aan de verkeerde kant — overtreding.",
      "Te vroeg doorlopen vóór de achterste voet van de ruck is buitenspel.",
    ],
  },
  "offside-3": {
    simpleExplanation: "Niet-scrummende spelers moeten achter de achterste voet van hun eigen scrum staan, anders zijn ze buitenspel.",
    examples: [
      "De fly-half staat vóór de achterste voet van de scrum — buitenspel.",
      "De aanvallende scrumhalf mag naast de scrum staan, maar niet voor de bal.",
      "Te vroeg doorlopen bij een scrum geeft de tegenstander een penalty.",
    ],
  },
  "offside-4": {
    simpleExplanation: "Als een ploeggenoot schopt, zijn alle spelers vóór de kicker buitenspel en moeten ze wachten tot ze binnenpel worden gezet.",
    examples: [
      "De fly-half schopt — alle spelers voor hem moeten stoppen tot de kicker hen inhaalt.",
      "Een buitenspelspeler die de bal opvangt voor de tegenstander geeft een penalty.",
      "De kicker of een andere ploeggenoot achter de kicker zet hen binnenpel als hij hen inhaalt.",
    ],
  },
  "offside-5": {
    simpleExplanation: "Opzettelijk buitenspel spelen geeft de tegenstander altijd een penalty op de plaats van de overtreding.",
    examples: [
      "Een verdediger loopt opzettelijk voor de ruck om de aanval te stoppen — penalty.",
      "De penalty wordt genomen op de exacte plek van de overtreding.",
      "Buitenspel in het in-goal wordt bestraft met een penalty op de 5-meterlijn.",
    ],
  },
  "foulplay-1": {
    simpleExplanation: "Foul play is elke handeling die ingaat tegen de letter en geest van de regels — van gevaarlijk spel tot persistente overtredingen.",
    examples: [
      "Een speler trekt bewust aan het shirt van de tegenstander zonder dat er een tacklepoging is — obstruction.",
      "Opzettelijk de scrum laten inzakken om de druk te ontwijken — foul play.",
      "Een speler die de scheidsrechter uitscheldt — misconduct.",
    ],
  },
  "foulplay-2": {
    simpleExplanation: "Een hoge tackle raakt de schouders of hoger van de drager. Dit is altijd gevaarlijk spel en wordt bestraft met een penalty of kaart.",
    examples: [
      "Een aanvaller duikt te hoog in en raakt het hoofd — directe rode kaart.",
      "Een tackle die laag begint maar bij contact omhoogschiet naar de nek — penalty.",
      "Een no-arm charge waarbij het hoofd wordt geraakt — directe rode kaart.",
    ],
  },
  "foulplay-3": {
    simpleExplanation: "In een ruck of maul mag je tegenstanders nooit schoppen, trappen of stampen. Opzettelijk inzakken is ook verboden.",
    examples: [
      "Een speler stampt op de hand van een tegenstander in een ruck — rode kaart.",
      "Een speler duikt zonder binding de ruck in en gooit hem omver — penalty.",
      "Opzettelijk een maul laten inzakken om de aanval te stoppen — penalty.",
    ],
  },
  "foulplay-4": {
    simpleExplanation: "Slaan, trappen, kopstoten of bijten is altijd verboden en leidt tot een gele of rode kaart afhankelijk van de ernst.",
    examples: [
      "Een speler geeft na een tackle een stomp op de rug — rode kaart.",
      "Een kopstoot in een gedrang — directe rode kaart.",
      "Een subtiele elleboogstoot die de scheidsrechter ziet — gele kaart.",
    ],
  },
  "foulplay-5": {
    simpleExplanation: "Bewust een tegenstander zonder bal in de weg lopen of blokkeren is obstruction en geeft altijd een penalty.",
    examples: [
      "Een aanvaller blokkeert de verdediger zodat zijn ploeggenoot vrij doorbreekt — penalty.",
      "Een speler loopt recht voor de tegenstander langs om hem te hinderen — obstruction.",
      "Een loper springt voor de achtervolgende verdediger — overtreding.",
    ],
  },
  "foulplay-6": {
    simpleExplanation: "Een gele kaart betekent 10 minuten van het veld (sin-bin). Een rode kaart is definitieve uitsluiting.",
    examples: [
      "Gevaarlijk spel bij eerste overtreding: gele kaart — bij herhaling rood.",
      "Een ernstige hoge tackle waarbij het hoofd wordt geraakt — directe rode kaart.",
      "Een speler overtreedt herhaaldelijk: scheidsrechter geeft gele kaart als waarschuwing.",
    ],
  },
};

const rugbyKnowledge: Record<string, { answer: string; shortAnswer: string; confident: boolean; sources: { law: string; title: string; excerpt: string }[]; relatedQuestions: string[] }> = {
  default: {
    shortAnswer: "Ik kon geen specifieke regel vinden die exact aansluit bij jouw vraag.",
    answer: "Rugby union wordt geregeerd door de World Rugby Laws of the Game. Elke wet dekt een specifiek aspect van het spel. Probeer een vraag te stellen over scrums (Law 19), tackles (Law 14), rucks (Law 15), mauls (Law 16), line-outs (Law 18) of buitenspel (Law 10).",
    confident: false,
    sources: [
      { law: "Law 1", title: "The Ground", excerpt: "A match is played on a rectangular playing area." }
    ],
    relatedQuestions: ["Wat is een ruck?", "Hoe werkt een scrum?", "Wat is de buitenspelregel?"]
  },
  scrum: {
    shortAnswer: "Een scrum is een herstart waarbij acht spelers van elk team gebonden samendrukken om de bal te veroveren.",
    answer: "Een scrum is een methode om het spel te hervatten waarbij acht spelers van elk team gebonden samendrukken. De scrumhalf gooit de bal in de tunnel en de hookers proberen de bal te winnen. Essentiële regels: de bal moet recht worden ingegooid, de scrum mag niet opzettelijk ingezakt worden en spelers moeten correct gebonden zijn. Bij een overtreding wordt een penalty toegekend.",
    confident: true,
    sources: [
      { law: "Law 19", title: "Scrum", excerpt: "A scrum is formed by eight players from each team binding together in a specific formation." },
      { law: "Law 19.7", title: "Putting the ball into the scrum", excerpt: "The scrum-half must put the ball in straight along the middle line." },
      { law: "Law 19.11", title: "Collapsing", excerpt: "A player must not intentionally collapse a scrum. Penalty: Penalty kick." }
    ],
    relatedQuestions: ["Wat is de engage-volgorde bij een scrum?", "Kan een scrum worden gedraaid?", "Wat gebeurt er als een scrum inzakt?"]
  },
  tackle: {
    shortAnswer: "Een tackle is gevaarlijk als de tackler contact maakt boven de schouderlijn van de tegenstander.",
    answer: "Een tackle vindt plaats wanneer de baldrager door een tegenstander wordt vastgehouden en tegen de grond gebracht. Na een tackle: de getackelde speler moet de bal onmiddellijk loslaten; de tackler moet de baldrager loslaten en wegmaken; andere spelers moeten op hun benen staan en van de juiste kant naderen. Hoge tackles (boven de schouders) zijn verboden en gevaarlijk (Law 9.13).",
    confident: true,
    sources: [
      { law: "Law 14", title: "Tackle: ball-carrier brought to ground", excerpt: "A tackle occurs when the ball-carrier is held by one or more opponents and is brought to ground." },
      { law: "Law 14.2", title: "Tackled player", excerpt: "A tackled player must immediately make the ball available." },
      { law: "Law 9.13", title: "High tackle", excerpt: "A player must not tackle or attempt to tackle an opponent above the line of the shoulders." }
    ],
    relatedQuestions: ["Wat is een ruck?", "Wat is een hoge tackle?", "Wat moet de tackler doen?"]
  },
  ruck: {
    shortAnswer: "Nee — zodra een ruck is gevormd, mag de bal niet met de handen worden opgepakt. Dat is alleen toegestaan wanneer de ruck voorbij is.",
    answer: "Een ruck is een fase waarbij de bal op de grond ligt en spelers van beide teams er in contact overheen staan. Zodra een ruck is gevormd, mogen spelers de bal niet met de handen aanraken — hij moet met de voeten worden gespeeld. Spelers moeten vanachter hun achterste teamgenoot deelnemen en met minimaal één arm gebonden zijn.",
    confident: true,
    sources: [
      { law: "Law 15", title: "Ruck", excerpt: "A ruck is a phase of play where the ball is on the ground and one or more players from each team are in contact over it." },
      { law: "Law 15.8", title: "Offside at ruck", excerpt: "The offside line for each team is parallel to the goal line and passes through the hindmost point of their hindmost player." }
    ],
    relatedQuestions: ["Hoe eindigt een ruck?", "Mag je de bal oppakken in een ruck?", "Wat is buitenspel bij een ruck?"]
  },
  lineout: {
    shortAnswer: "Het team dat de bal niet in touch heeft gespeeld, gooit in. De bal moet recht over het midden van de line-out worden gegooid.",
    answer: "Een line-out vindt plaats wanneer de bal in touch gaat. Het team dat de bal niet in touch heeft gespeeld, gooit in. De bal moet recht over het midden worden gegooid en minimaal 5 meter afleggen. Spelers mogen worden opgetild om de bal te vangen. Niet-deelnemers moeten 10 meter terugstaan.",
    confident: true,
    sources: [
      { law: "Law 18", title: "Touch and line-out", excerpt: "A line-out takes place when the ball is thrown in from touch." },
      { law: "Law 18.6", title: "Throwing in", excerpt: "The ball must be thrown in straight down the middle of the line-out." },
      { law: "Law 18.10", title: "Lifting", excerpt: "Players may be lifted or supported by team-mates in a line-out." }
    ],
    relatedQuestions: ["Wie gooit in bij een line-out?", "Hoeveel spelers moeten in de line-out staan?", "Wat is een snelle ingooi?"]
  },
  offside: {
    shortAnswer: "Buitenspel betekent dat een speler vóór de teamgenoot staat die de bal als laatste heeft gespeeld.",
    answer: "Buitenspel in rugby betekent dat een speler voor de teamgenoot staat die de bal als laatste heeft gespeeld. Bij vaste spelvormen wordt de buitenspellijn bepaald door de achterste voet van de spelers in die spelvorm. Buitenspel staan is op zichzelf geen overtreding, maar een buitenspelspeler mag het spel niet beïnvloeden of richting de bal bewegen.",
    confident: true,
    sources: [
      { law: "Law 10", title: "Offside and onside in general play", excerpt: "A player is in an offside position if that player is in front of a team-mate who is carrying the ball or who last played it." },
      { law: "Law 10.4", title: "Offside penalty", excerpt: "When a player commits an offside offence, the opposing team is awarded a penalty kick." }
    ],
    relatedQuestions: ["Wat is buitenspel bij een ruck?", "Hoe kom je terug binnenpel?", "Wat is de straf voor buitenspel?"]
  },
  penalty: {
    shortAnswer: "Bij een penalty mag het niet-overtredende team kiezen: schop op doel (3 punten), schop naar touch, tap-schop of scrum.",
    answer: "Penalties worden toegekend bij overtredingen. Het niet-overtredende team kan kiezen: schop naar touch (met line-out ingooi), schop op doel (3 punten), tap-schop en doorspelen, of een scrum. Bij een penalty moet het overtredende team 10 meter terugkeren.",
    confident: true,
    sources: [
      { law: "Law 22", title: "Penalty and free kicks", excerpt: "A penalty kick is awarded to the non-offending team at the place of an infringement." },
      { law: "Law 22.6", title: "Penalty goal", excerpt: "A penalty goal is scored by kicking the ball over the crossbar from a penalty kick. It is worth 3 points." }
    ],
    relatedQuestions: ["Wat is een vrije schop?", "Mag een penalty naar touch worden geschopt?", "Hoeveel punten is een penalty doelpunt?"]
  },
  maul: {
    shortAnswer: "Een maul begint wanneer de baldrager wordt vastgehouden door een tegenstander terwijl een eigen speler ook bindt.",
    answer: "Een maul begint wanneer een speler met de bal wordt vastgehouden door een tegenstander en een teamgenoot ook aan de baldrager bindt. De bal moet van de grond zijn tijdens een maul. Spelers moeten op de benen staan en vanachter de achterste teamgenoot deelnemen. Een maul die langer dan 5 seconden stilstaat, resulteert in een scrum.",
    confident: true,
    sources: [
      { law: "Law 16", title: "Maul", excerpt: "A maul begins when a player carrying the ball is held by one or more opponents, and one or more of the ball-carrier's team-mates bind on the ball-carrier." },
      { law: "Law 16.8", title: "Offside at maul", excerpt: "The offside line for each team is the hindmost foot of the team's hindmost player in the maul." }
    ],
    relatedQuestions: ["Wat is het verschil tussen een ruck en een maul?", "Wanneer wordt een maul een ruck?", "Mag je de bal uit een maul halen?"]
  },
  foulplay: {
    shortAnswer: "Foul play omvat elke handeling tegen de letter en geest van de regels — van hoge tackles tot obstruction.",
    answer: "Foul play omvat alle handelingen tegen de letter en geest van de regels. Belangrijke categorieën: gevaarlijke tackles (hoge tackles, no-arm tackles), slaan of schoppen van tegenstanders, obstruction en het opzettelijk laten inzakken van rucks of mauls. Scheidsrechters kunnen een gele kaart (10 minuten sin-bin) of een rode kaart (definitieve uitsluiting) geven. Alle foul play valt onder Law 9.",
    confident: true,
    sources: [
      { law: "Law 9", title: "Foul play", excerpt: "Foul play is anything a player does within the playing enclosure that is against the letter and spirit of the laws." },
      { law: "Law 9.13", title: "High tackle", excerpt: "A player must not tackle or attempt to tackle an opponent above the line of the shoulders." },
      { law: "Law 9.22", title: "Yellow and red cards", excerpt: "A yellow card means a player is temporarily suspended. A red card means the player is permanently excluded from the match." }
    ],
    relatedQuestions: ["Wat is een hoge tackle?", "Wat is een gele kaart?", "Wat telt als obstruction?"]
  }
};

function findBestAnswer(question: string) {
  const q = question.toLowerCase();
  if (q.includes("scrum") || q.includes("gedrang")) return rugbyKnowledge.scrum;
  if (q.includes("tackle") || q.includes("tackl") || q.includes("gevaarlijk") || q.includes("hoge tackle")) return rugbyKnowledge.tackle;
  if (q.includes("ruck") || q.includes("grond") || q.includes("oppakken") || q.includes("pik")) return rugbyKnowledge.ruck;
  if (q.includes("line-out") || q.includes("lineout") || q.includes("line out") || q.includes("ingooi") || q.includes("touch")) return rugbyKnowledge.lineout;
  if (q.includes("offside") || q.includes("buitenspel") || q.includes("off-side")) return rugbyKnowledge.offside;
  if (q.includes("penalty") || q.includes("straf") || q.includes("overtreding")) return rugbyKnowledge.penalty;
  if (q.includes("maul") || q.includes("gedrang staand")) return rugbyKnowledge.maul;
  if (q.includes("knock") || q.includes("knock-on") || q.includes("voorwaarts") || q.includes("knockon")) return rugbyKnowledge.ruck;
  if (q.includes("foul") || q.includes("kaart") || q.includes("geel") || q.includes("rood") || q.includes("card") || q.includes("yellow") || q.includes("red card") || q.includes("obstruct") || q.includes("gevaarlijk") || q.includes("dangerous") || q.includes("sin")) return rugbyKnowledge.foulplay;
  return rugbyKnowledge.default;
}

router.get("/categories", (_req, res) => {
  const data = GetCategoriesResponse.parse(categories);
  res.json(data);
});

router.get("/rules", (req, res) => {
  const { category, search } = req.query;
  const params = GetRulesQueryParams.parse({ category, search });

  let filtered = rules;
  if (params.category) {
    filtered = filtered.filter((r) => r.category === params.category);
  }
  if (params.search) {
    const q = params.search.toLowerCase();
    filtered = filtered.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        r.fullText.toLowerCase().includes(q) ||
        r.lawReference.toLowerCase().includes(q)
    );
  }

  const enriched = filtered.map((r) => ({ ...r, ...ruleDetails[r.id] }));
  const data = GetRulesResponse.parse(enriched);
  res.json(data);
});

router.get("/rules/:id", (req, res) => {
  const rule = rules.find((r) => r.id === req.params.id);
  if (!rule) {
    return res.status(404).json({ error: "Rule not found" });
  }
  const enriched = { ...rule, ...ruleDetails[rule.id] };
  const data = GetRulesResponseItem.parse(enriched);
  res.json(data);
});

router.post("/chat", (req, res) => {
  const body = ChatAboutRugbyBody.parse(req.body);
  const answer = findBestAnswer(body.question);
  const data = ChatAboutRugbyResponse.parse(answer);
  res.json(data);
});

export default router;
