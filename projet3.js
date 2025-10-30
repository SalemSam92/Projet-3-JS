const prompt = require('prompt-sync')()

// 1. Définition des attaques
// Quatre attaques sont définies comme objets avec trois propriétés :
// • 	name : nom de l’attaque
// • 	puissance : effet de l’attaque (négatif = dégâts, positif = soin)
// • 	précision : difficulté de réussite (plus le chiffre est élevé, plus l’attaque est difficile à réussir)
// Les attaques sont regroupées dans un tableau arrayAttaques.
// 2. Définition des personnages
// Deux objets représentent les combattants :
// • player	 : le joueur humain
// • ordi	 : le lutin contrôlé par l’ordinateur
let attaqueOne = {
   name: "frappe Rapide",
   puissance: -10,
   precision: 1
}
let attaqueTwo = {
   name: "Soin Léger",
   puissance: 15,
   precision: 2
}
let attaqueThree = {
   name: "Coup Puissant",
   puissance: -20,
   precision: 2
}
let attaqueFour = {
   name: "frappe Dévastratrice",
   puissance: -30,
   precision: 3

}

let arrayAttaques = [attaqueOne, attaqueTwo, attaqueThree, attaqueFour]

// 2. Définition des personnages
// Deux objets représentent les combattants :
// • player	 : le joueur humain
// • 	ordi : le lutin contrôlé par l’ordinateur
let player = {
   name: "guerrier du feu",
   pv: 50
}
let ordi = {
   name: "sombre lutin",
   pv: 50
}
// 3. Variables de jeu
// Des variables sont utilisées pour stocker les choix d’attaque du joueur et du lutin, ainsi qu’un prompt d’introduction.
let choice = 0
let choiceSombreLutin = 0
let attaqueLutin = 0
let game = prompt("Prêt pour le combat contre le sombre Lutin? ")



// 4. Fonction listeAttaques()
// Cette fonction affiche les noms des attaques disponibles, demande au joueur de choisir une attaque (entre 1 et 4), 
// vérifie que le choix est valide, puis retourne l’objet correspondant à l’attaque choisie.

function listeAttaques() {
   let choice = prompt("Choisi une attaque")

   for (let i = 0; i < arrayAttaques.length; i++) {
      console.log(arrayAttaques[i].name);
   }
   choice = parseFloat(prompt("Tape 1, 2, 3 ou 4"))

   while (choice <= 0 || choice > 4) {
      console.log("Il faut taper un chiffre entre 1 et 4");
      choice = parseFloat(prompt("Tape 1, 2, 3 ou 4"))

   }
   console.log(arrayAttaques[choice - 1].name);
   console.log(`${player.name} lance l'attaque ${arrayAttaques[choice - 1].name} sur ${ordi.name}`)

   return arrayAttaques[choice - 1]
}

// / 5. Fonction injury()
// Cette fonction applique les effets d’une attaque :
// • 	Elle utilise la fonction randomize() pour déterminer si l’attaque réussit.
// • 	Si l’attaque réussit :
// • 	Si la puissance est positive, le lanceur se soigne.
// • 	Si la puissance est négative, la cible subit des dégâts.
// • 	Si l’attaque échoue, un message est affiché.
function injury(atak, target, luncher) {
   if (randomize(0, atak.precision) == atak.precision) {
      if (atak.puissance > 0) {
         luncher.pv += atak.puissance
         console.log(luncher.name + " " + "s'est soigné");
      } else {
         target.pv += atak.puissance
         console.log(target.name + " " + "est touché  " + atak.puissance);
      }
   } else {
      console.log("L'attaque a échoué");
   }
   
}
choice = listeAttaques()
injury(choice, ordi, player)


// 6.Fonction randomize()
// Cette fonction génère un nombre aléatoire entre deux bornes incluses. 
// Elle est utilisée pour tester la réussite d’une attaque en fonction de sa précision.
function randomize(min, max) {
   return Math.round(Math.random() * (max - min) + min)
}
// 7. Fonction contreOffensive()
// Le lutin choisit une attaque aléatoire parmi les quatre disponibles et l’applique au joueur.
function contreOffensive() {
   choiceSombreLutin = randomize(0,3)
   attaqueLutin = arrayAttaques[choiceSombreLutin]
   console.log(`${ordi.name} lance l'attaque ${attaqueLutin.name} sur ${player.name}`)
}
contreOffensive();
injury(attaqueLutin, player, ordi)


console.log(`${player.name} a ${player.pv} pv`);
console.log(`${ordi.name} a ${ordi.pv} pv`);

// / 8. Boucle de combat
// Une boucle while() continue le combat tant que les deux personnages ont des points de vie positifs :
// • 	Le joueur choisit une nouvelle attaque à chaque tour.
// • 	Le lutin riposte avec une attaque aléatoire.
// • 	Les points de vie sont mis à jour et affichés.
// • 	Si l’un des deux tombe à 0 pv ou moins, le combat s’arrête et un message de victoire est affiché.
while (player.pv >= 0 && ordi.pv >= 0) {
     // remettre choice =listeAttaques() pour récuperer l'attaque suivante a chaque tour avec sa puissance, 
     // sinon le nom change visuellement  mais la puissance appliquée reste celle du tour précédent.

   choice = listeAttaques();       
   injury(choice, ordi, player)

   contreOffensive();
   injury(attaqueLutin, player, ordi)

   console.log(`${player.name} a ${player.pv} pv`);
   console.log(`${ordi.name} a ${ordi.pv} pv`);

   if (player.pv <= 0) {
      console.log(`${ordi.name} a gagné le combat`);
      console.log("A bientôt pour un nouveau combat !!");
   }

   if (ordi.pv <= 0) {
      console.log(`${player.name} a gagné le combat`);
      console.log("A bientôt pour un nouveau combat !!");
   }

}






