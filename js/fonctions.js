/**
 * EPISODE 1 & 11 - Validation Email
 */
export const validerEmail = (email) => {
    return email.includes('@');
};

/**
 * EPISODE 2 & 11 - Validation Mot de passe
 */
export const validerMotDePasse = (mdp) => {
    const aHuitCaracteres = mdp.length >= 8;
    const aUneMajuscule = /[A-Z]/.test(mdp);
    const aUnChiffre = /[0-9]/.test(mdp);
    return aHuitCaracteres && aUneMajuscule && aUnChiffre;
};

/**
 * EPISODE 3 - Pluriel des enfants
 */
export const formaterMessageEnfants = (nom, nb) => {
    if (nb === 0) return ${nom}, vous n'avez pas d'enfant.;
    if (nb === 1) return ${nom}, vous avez 1 enfant.;
    return ${nom}, vous avez ${nb} enfants.;
};

/**
 * EPISODE 4 & 11 - Format Date
 */
export const validerFormatDate = (date) => {
    return /^\d{2}\/\d{2}\/\d{4}$/.test(date);
};

/**
 * EPISODE 5 - Titre selon sexe
 */
export const obtenirTitre = (sexe) => {
    return sexe.toUpperCase() === 'M' ? 'M' : 'Mme';
};

/**
 * EPISODE 6 & 11 - Nom du jour
 */
export const obtenirJour = (num) => {
    const jours = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
    return jours[num - 1] || "Jour inconnu";
};

/**
 * EPISODE 7 & 11 - Moyenne
 */
export const calculerMoyenne = (notes) => {
    if (notes.length === 0) return 0;
    return notes.reduce((acc, n) => acc + n, 0) / notes.length;
};

/**
 * EPISODE 9 - Table de multiplication
 */
export const tableMultiplication = (n) => {
    for (let i = 1; i <= 10; i++) {
        console.log(${n} x ${i} = ${n * i});
    }
};

/**
 * EPISODE 10 - Parité
 */
export const estPair = (n) => {
    return n % 2 === 0;
};