/* =========================================================
   ÉPISODE 1 : DONNE-MOI TON ADRESSE E-MAIL
   ========================================================= */
const email = prompt("Épisode 1 : Entrez votre e-mail :");
if (!fn.validerEmail(email)) {
    alert("Erreur : l'adresse e-mail n'est pas correctement saisie.");
}

/* =========================================================
   ÉPISODE 2 : CHOISIS UN MOT DE PASSE
   ========================================================= */
const mdp = prompt("Épisode 2 : Choisissez un mot de passe (8 car. min, 1 majuscule, 1 chiffre) :");
if (!fn.validerMotDePasse(mdp)) {
    alert("Erreur : le mot de passe ne respecte pas les critères.");
}

/* =========================================================
   ÉPISODE 3 : AU PLURIEL
   ========================================================= */
const nomE3 = prompt("Épisode 3 : Votre nom ?");
const nbEnfants = parseInt(prompt("Épisode 3 : Nombre d'enfants ?"), 10);
alert(fn.formaterMessageEnfants(nomE3, nbEnfants));

/* =========================================================
   ÉPISODE 4 : DIS-MOI, QUAND ES-TU NÉ ?
   ========================================================= */
const dateNais = prompt("Épisode 4 : Date de naissance (JJ/MM/AAAA) :");
if (!fn.validerFormatDate(dateNais)) {
    alert("Erreur : le format de la date est incorrect (attendu : JJ/MM/AAAA).");
}

/* =========================================================
   ÉPISODE 5 : FICHE DE RENSEIGNEMENT
   ========================================================= */
const prenomE5 = prompt("Épisode 5 : Prénom ?");
const nomE5 = prompt("Épisode 5 : Nom ?");
const sexeE5 = prompt("Épisode 5 : Sexe (M/F) ?");

const userObj = { nom: nomE5, prenom: prenomE5, sexe: sexeE5 };
userObj.titre = fn.obtenirTitre(sexeE5);
console.log("Épisode 5 - Objet crée :", userObj);

/* =========================================================
   ÉPISODE 6 : QUEL JOUR SOMMES-NOUS ?
   ========================================================= */
const numJour = parseInt(prompt("Épisode 6 : Entrez le numéro du jour (1-7) :"), 10);
alert("Épisode 6 : Le jour correspondant est : " + fn.obtenirJour(numJour));

/* =========================================================
   ÉPISODE 7 : ADMIS OU RECALÉ
   ========================================================= */
let listeNotes = [];
let noteSaisie;
while (true) {
    noteSaisie = prompt("Épisode 7 : Entrez une note de 0 à 20 (ou tapez 'fin') :");
    if (noteSaisie.toLowerCase() === 'fin') break;
    
    let n = parseFloat(noteSaisie);
    if (!isNaN(n) && n >= 0 && n <= 20) {
        listeNotes.push(n);
    }
}
alert("Épisode 7 : Votre moyenne est de " + fn.calculerMoyenne(listeNotes).toFixed(2));

/* =========================================================
   ÉPISODE 8 : PROCLAMATION
   ========================================================= */
// Note : Le nombre d'élèves est inconnu, on utilise une logique d'objets
let classe = [];
let stop = false;
while (!stop) {
    let nomEleve = prompt("Épisode 8 : Nom de l'élève (ou laisser vide pour arrêter) :");
    if (!nomEleve) {
        stop = true;
    } else {
        let moy = parseFloat(prompt(`Épisode 8 : Moyenne de ${nomEleve} :`));
        classe.push({ nom: nomEleve, moyenne: moy });
    }
}
if (classe.length > 0) {
    const major = classe.reduce((p, c) => (c.moyenne > p.moyenne ? c : p), classe[0]);
    alert(`Épisode 8 : Le premier est ${major.nom} avec ${major.moyenne}/20`);
}

/* =========================================================
   ÉPISODE 9 : A TABLE !
   ========================================================= */
const nTable = parseInt(prompt("Épisode 9 : Quelle table de multiplication afficher ?"), 10);
fn.tableMultiplication(nTable);

/* =========================================================
   ÉPISODE 10 : PAIR OU IMPAIR ?
   ========================================================= */
const nPair = parseInt(prompt("Épisode 10 : Entrez un nombre pour tester sa parité :"), 10);
alert("Épisode 10 : Le nombre est " + (fn.estPair(nPair) ? "Pair" : "Impair"));