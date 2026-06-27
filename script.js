// Email découpé en 3 morceaux puis recollé
var e1 = "batmeet672";
var e2 = "@";
var e3 = "gmail.com";
// On recolle les 3 morceaux avec "+"
var emailEquipe = e1 + e2 + e3;

// Téléphone découpé de la même façon
var t1 = "+243";
var t2 = " 98 125";
var t3 = " 04 49";
var telEquipe = t1 + t2 + t3;

function afficherPhoto(idPhoto, idBouton) {

    // "document.getElementById" = cherche dans la page HTML
    // l'élément qui a cet identifiant (id="...")
    var zonePhoto = document.getElementById(idPhoto);
    var bouton    = document.getElementById(idBouton);

    // On vérifie l'état actuel de la photo
    // ".style.display" = la propriété CSS "display" de l'élément
    // "none"  = caché
    // "block" = visible
    // ""      = pas encore défini (aussi considéré comme caché)
    if (zonePhoto.style.display === "none" || zonePhoto.style.display === "") {

        // La photo est cachée → on l'affiche
        zonePhoto.style.display = "block";

        // On change le texte du bouton pour indiquer
        // qu'un nouveau clic va cacher la photo
        bouton.textContent = "🙈 Cacher la photo";

    } else {

        // La photo est visible → on la cache
        zonePhoto.style.display = "none";

        // On remet le texte d'origine du bouton
        bouton.textContent = "📸 Voir ma photo";
    }
}
// Fin de afficherPhoto()
// Note : une seule fonction pour les 9 membres !
// On lui passe juste l'id du membre concerné à chaque fois.


// ============================================================
// PARTIE 3 : AFFICHER L'EMAIL — PAGE CONTACT
//
// Quand on clique sur "Afficher l'email",
// cette fonction écrit l'email dans la page
// et cache le bouton (plus besoin de cliquer deux fois).
// ============================================================

function afficherEmail() {

    // On cherche la zone vide où écrire l'email
    var zone = document.getElementById('zone-email');

    // On écrit l'email dans cette zone
    // innerHTML permet d'écrire du HTML à l'intérieur d'un élément
    // On crée un lien <a> cliquable qui ouvre l'appli email
    zone.innerHTML = " <a href='mailto:" + emailEquipe + "'>"
        + emailEquipe + "</a>";

    // On cache le bouton — l'email est maintenant affiché,
    // pas besoin de garder le bouton visible
    document.getElementById('btn-email').style.display = 'none';
}
// Fin de afficherEmail()


// ============================================================
// PARTIE 4 : AFFICHER LE TÉLÉPHONE — PAGE CONTACT
//
// Même principe que afficherEmail() mais pour le numéro.
// ============================================================

function afficherTelephone() {

    var zone = document.getElementById('zone-tel');

    // On écrit le numéro en gras (<b>) dans la zone
    zone.innerHTML = " <b>" + telEquipe + "</b>";

    // On cache le bouton
    document.getElementById('btn-tel').style.display = 'none';
}
// Fin de afficherTelephone()


// ============================================================
// PARTIE 5 : ENVOYER LA RÉSERVATION — PAGE RÉSERVATION
//
// C'est la fonction la plus longue. Elle fait 4 choses :
//   1. Lire toutes les valeurs du formulaire
//   2. Vérifier que le prénom est rempli
//   3. Ouvrir Gmail avec l'email déjà rédigé (mailto:)
//   4. Afficher un résumé vert de confirmation sur la page
// ============================================================

function envoyerReservation() {

    // -- Étape 1 : Lire les valeurs des champs ---------------
    // ".value" = récupère ce que l'utilisateur a tapé ou choisi
    var prenom      = document.getElementById('prenom').value;
    var destination = document.getElementById('destination').value;
    var dateDepart  = document.getElementById('date-depart').value;
    var dateRetour  = document.getElementById('date-retour').value;
    var voyageurs   = document.getElementById('voyageurs').value;
    var classe      = document.getElementById('classe').value;
    var hebergement = document.getElementById('hebergement').value;
    var budget      = document.getElementById('budget').value;
    var message     = document.getElementById('message').value;

    // -- Étape 2 : Vérifier que le prénom est rempli ---------
    // "===" = compare si deux valeurs sont exactement égales
    // "" = chaîne vide (le champ n'a rien dedans)
    if (prenom === "") {
        // "alert" = affiche une petite fenêtre d'avertissement
        alert("⚠️ Merci d'entrer ton prénom avant d'envoyer !");
        // "return" = on arrête la fonction ici, on n'envoie rien
        return;
    }

    // -- Étape 3 : Récupérer les activités cochées -----------
    // On crée un tableau vide pour stocker les activités
    // "[]" = tableau vide en JavaScript
    var activites = [];

    // ".checked" = true si la case est cochée, false sinon
    // ".push()" = ajoute un élément dans le tableau
    if (document.getElementById('act1').checked) activites.push("Visites guidées");
    if (document.getElementById('act2').checked) activites.push("Excursions nature");
    if (document.getElementById('act3').checked) activites.push("Gastronomie locale");
    if (document.getElementById('act4').checked) activites.push("Sport et aventure");
    if (document.getElementById('act5').checked) activites.push("Shopping");
    if (document.getElementById('act6').checked) activites.push("Détente et spa");
    if (document.getElementById('act7').checked) activites.push("Photographie");

    // ".join(", ")" = transforme le tableau en texte séparé par des virgules
    // Ex : ["Shopping", "Détente"] devient "Shopping, Détente"
    var activitesTexte = activites.length > 0
        ? activites.join(", ")
        : "Non précisé";

    // Dates : si vides on met "Non précisé"
    var affichageDepart = dateDepart !== "" ? dateDepart : "Non précisé";
    var affichageRetour = dateRetour !== "" ? dateRetour : "Non précisé";

    // -- Étape 4 : Construire le contenu de l'email ----------
    var sujet = "Demande de devis - " + destination + " - " + prenom;

    var corps =
        "Bonjour équipe WanderTeam," +
        "\n\nJe souhaite recevoir un devis pour le voyage suivant :" +
        "\n\n--- INFORMATIONS DU VOYAGEUR ---" +
        "\nPrénom : " + prenom +
        "\n\n--- DÉTAILS DU VOYAGE ---" +
        "\nDestination : " + destination +
        "\nDate de départ : " + affichageDepart +
        "\nDate de retour : " + affichageRetour +
        "\nNombre de voyageurs : " + voyageurs +
        "\nClasse de vol : " + classe +
        "\nHébergement souhaité : " + hebergement +
        "\nBudget maximum : " + budget +
        "\nActivités souhaitées : " + activitesTexte +
        "\n\n--- MESSAGE SUPPLÉMENTAIRE ---" +
        "\n" + (message !== "" ? message : "Aucun message supplémentaire.") +
        "\n\nCordialement,\n" + prenom;

    // -- Étape 5 : Ouvrir Gmail avec mailto: -----------------
    // "encodeURIComponent" = transforme le texte pour qu'il
    // soit compatible dans un lien URL (gère les accents, espaces...)
    var lienEmail = "mailto:" + emailEquipe
        + "?subject=" + encodeURIComponent(sujet)
        + "&body="    + encodeURIComponent(corps);

    // "window.location.href" = redirige vers le lien
    // Ici le lien mailto: ouvre l'application email du visiteur
    window.location.href = lienEmail;

    // -- Étape 6 : Afficher le résumé vert -------------------
    var boite = document.getElementById('confirmation');

    // On écrit le contenu HTML de la boîte de confirmation
    boite.innerHTML =
        "<h3>✅ Demande envoyée avec succès !</h3>" +
        "<p><b>Merci " + prenom + " !</b> Gmail s'est ouvert avec ta demande prête.</p>" +
        "<p>✈️ <b>Destination :</b> " + destination + "</p>" +
        "<p>📅 <b>Départ :</b> " + affichageDepart + " &nbsp;|&nbsp; <b>Retour :</b> " + affichageRetour + "</p>" +
        "<p>👥 <b>Voyageurs :</b> " + voyageurs + "</p>" +
        "<p>🪑 <b>Classe :</b> " + classe + "</p>" +
        "<p>🏨 <b>Hébergement :</b> " + hebergement + "</p>" +
        "<p>💵 <b>Budget :</b> " + budget + "</p>" +
        "<p>🎯 <b>Activités :</b> " + activitesTexte + "</p>" +
        "<p><i>Notre équipe te répond dans les 48h. N'oublie pas d'appuyer sur Envoyer dans Gmail !</i></p>";

    // On rend la boîte visible (elle était cachée avec display:none)
    boite.style.display = "block";

    // On fait défiler la page jusqu'à la boîte de confirmation
    // "smooth" = défilement animé, pas brusque
    boite.scrollIntoView({ behavior: 'smooth' });
}
// Fin de envoyerReservation()


// ============================================================
// PARTIE 6 : ENVOYER LE MESSAGE — PAGE CONTACT
//
// Plus simple que la réservation :
// juste prénom, email, sujet et message.
// ============================================================

function envoyerContact() {

    // Lire les champs du formulaire contact
    var prenom     = document.getElementById('prenom').value;
    var emailVis   = document.getElementById('email-visiteur').value;
    var sujet      = document.getElementById('sujet').value;
    var message    = document.getElementById('message').value;
    var newsletter = document.getElementById('newsletter').checked;

    // Vérifications : prénom et message obligatoires
    if (prenom === "") {
        alert("⚠️ Merci d'entrer ton prénom !");
        return;
    }
    if (message === "") {
        alert("⚠️ Merci d'écrire un message avant d'envoyer !");
        return;
    }

    // Construire le sujet et le corps de l'email
    var sujetEmail = "[WanderTeam Contact] " + sujet + " — " + prenom;

    var corpsEmail =
        "Bonjour équipe WanderTeam," +
        "\n\nNouveau message via le formulaire de contact." +
        "\n\n--- VISITEUR ---" +
        "\nPrénom : " + prenom +
        "\nEmail : " + (emailVis !== "" ? emailVis : "Non fourni") +
        "\nNewsletter : " + (newsletter ? "Oui" : "Non") +
        "\n\n--- SUJET ---\n" + sujet +
        "\n\n--- MESSAGE ---\n" + message +
        "\n\nCordialement,\n" + prenom;

    // Ouvrir Gmail avec l'email prêt
    var lienEmail = "mailto:" + emailEquipe
        + "?subject=" + encodeURIComponent(sujetEmail)
        + "&body="    + encodeURIComponent(corpsEmail);

    window.location.href = lienEmail;

    // Afficher la confirmation verte
    var boite = document.getElementById('confirmation');

    boite.innerHTML =
        "<h3>✅ Message envoyé avec succès !</h3>" +
        "<p><b>Merci " + prenom + " !</b> Gmail s'est ouvert avec ton message prêt.</p>" +
        "<p>📌 <b>Sujet :</b> " + sujet + "</p>" +
        "<p>⏱️ <b>Délai de réponse :</b> 24 à 48 heures</p>" +
        "<p><i>N'oublie pas de cliquer sur Envoyer dans Gmail !</i></p>";

    boite.style.display = "block";
    boite.scrollIntoView({ behavior: 'smooth' });
}
// Fin de envoyerContact()