let mainContainer = document.querySelector("#mainContainer")
let homeScreen = document.querySelector(".homeScreen")
let gameScreen = document.querySelector("#gameScreen")
let endScreen = document.querySelector("#endScreen")
let winScreen = document.querySelector("#winScreen")
let word = document.querySelector("#word")
let choosenLetter = document.querySelector("#choosenLetter")
let enterLetter = document.querySelector("#enterLetter")
let man = document.querySelector("#man")


let wordChoices = ["chat", "bonne", "gentil", "poire"]
let hiddenWord = []
let wordGame = ""
let wrongTry = 0
let goodTry = 0
const goodSound = new Audio("./assets/audio/correct.mp3")  //---> CREATION DE VARIABLE POUR LES SONS
const wrongSound = new Audio("./assets/audio/error.mp3")



// DISPLAY POUR DEPART DU JEU

homeScreen.style.display = "block"
gameScreen.style.display = "none"
man.style.display = "none"
endScreen.style.display = "none"
winScreen.style.display = "none"




//PAGE D'ACCUEIL AVEC LE BOUTON DEMARRER
let accueil = document.createElement("div")
accueil.textContent = "bienvenue dans le jeu du pendu"
homeScreen.appendChild(accueil)
let start = document.createElement("button")
start.textContent = "démarrer la partie"
homeScreen.appendChild(start)
start.style.width = "100px"



// ECOUTER SUR LE BOUTON DEMARRER POUR LANCER LA FCT STARTGAME() PUIS LE CHANGEMENT DES DISPLAY POUR AFFICHAGE DU JEU

start.addEventListener("click", function () {
    startGame()
    console.log(wordGame);

    homeScreen.style.display = "none"
    gameScreen.style.display = "block"
    man.style.display = "block"
    word.style.display = "block"
})




function randomize(min, max) {
    return Math.round(Math.random() * (max - min) + min)

}


//FCT QUI CHOISI LE MOT RANDOM ET LE CACHE PAR DES TIRETS


function randomWord() {                 //----->FONCTION QUI CHOISI LE MOT ALEATOIREMENT
    let wordGame = randomize(0, 3)      //----->DECLARE WORDGAME UTILISE LA FCT RANDOMIZE POUR CHOISIR DANS LE TABLEAU LE MOT
    return wordChoices[wordGame]        //----->RETOURNE L'INDEX WORDGAME DANS LE TABLEAU WORDCHOICES (LE MOT CHOISI PAR RANDOMIZE)
}

function startGame() {
    wordGame = randomWord()             //---> UTILISE LA FCT RANDOMWORD QUI CHOISIE UN MOT RANDOM DANS LE TABLEAU
    for (let i = 0; i < wordGame.length; i++) {     //---> AVEC UNE BOUCLE REMPLACE TOUTE LES LETTRE PAR LES TIRET GRACE A PUSH
        hiddenWord.push("_")
    }
    hiddendisplay = document.createElement("div")        //---> CREER LA DIV OU VA ETRE AFFICHER LE MOT CACHER
    hiddendisplay.textContent = hiddenWord.join(" ")  //---> LE CONTENUE DE HIDDENDISPLAY DEVIENT HIDDENWORD AVEC TIRET
                                                    //---> + .JOIN QUI EFFACE LES VIRGULE DU TABLEAU ET REMPLACE PAR UN ESPACE
    word.appendChild(hiddendisplay)
}


//FCT QUI PREND EN COMPTE LES LETTRES SOUMISES PAR L'UTILISATEUR POUR AVANCER DANS LE JEU

function userChoice() {                         //---> FCT POUR L'ENTREE UTILISATEUR
    
    let letter = enterLetter.value.toLowerCase()
    let good = false                          //---> DECLARE GOOD FAUX PAR DEFAUT

    if (/^[A-Za-z]$/.test(letter)) {     //---> /^[A-Za-z]$/ (ACCEPTE QUE LES LETTRES) + .TEST QUI TEST LETTER 
    } else {                            //---> (ENTER LETTER QUI EST LA LETTRE DONNER PAR L'UTILISATEUR)
        enterLetter.value = null        //---> ENTERLETTER.VALUE DEVIENS REINITIALISER
        good = null                     //--->GOOD EST DONC ANNULE ---> NE DECLENCHE NI ERREUR NI BONNE REPONSE
    }
    
    for (let i = 0; i < wordGame.length; i++) {      //---> BOUCLE POUR CHECK LES LETTRE DU MOT CACHER
        if (wordGame[i] === letter) {
            goodSound.cloneNode().play();
            goodLetter = document.createElement("p")
            goodLetter.textContent = enterLetter.value + " / "
            choosenLetter.appendChild(goodLetter)
            goodLetter.style.color = "green"
            goodTry++
            hiddenWord[i] = letter             //---> SI LETTRE CORRESPONDANTE DECLARE LE MOT CACHER + LA LETTRE TROUVER
            good = true                 //---> PASSE GOOD A TRUE POUR VALIDER LE CHANGEMENT DE HIDDENDISPLAY
        enterLetter.value = ""
        }

        hiddendisplay.textContent = hiddenWord.join(" "); //---> REMPLACE L'ANCIEN HIDDENDISPLAY (_ _ _ _ _) PAR LES LETTRE
                                                        //--->  TROUVER TOUT EN GARDANT L'ESPACE GRACE A .JOIN
    }

    if (good == false) {                          //---> SI GOOD RESTE SUR FALSE ALORS
        wrongSound.cloneNode().play();
        wrongTry++
        wrong = document.createElement("p")     //---> CREER UN "P" POUR AFFICHER LES LETTRES ERRONNE
        wrong.textContent = enterLetter.value + " / "     //---> WRONG PREND LA LETTRE ERRONNE ET L'AFFICHE DANS CHOOSENLETTER
        choosenLetter.appendChild(wrong)
        wrong.style.color = "red"
        enterLetter.value = ""


    }

    // SWITCH POUR VOIR EVOLUTION DU PENDU A CHAQUE ERREUR
    switch (wrongTry) {
        case 1:
            man.innerHTML = '<img src="./assets/img/tete.png">';
            break;
        case 2:
            man.innerHTML = '<img src="./assets/img/corps.png">';
            break;
        case 3:
            man.innerHTML = '<img src="./assets/img/brasUn.png">';
            break;
        case 4:
            man.innerHTML = '<img src="./assets/img/brasDeux.png">';
            break;
        case 5:
            man.innerHTML = '<img src="./assets/img/jambeUn.png">';
            break;
        case 6:
            man.innerHTML = '<img src="./assets/img/gameOver.png">';
            break;
        default:
            break;
    }
    if (wrongTry === 6) {
        gameScreen.style.display = "none"
        word.style.display = "none"
        endScreen.style.display = "block"
        man.style.display = "none"
        
        
        //ECRAN DE FIN DE PARTIE SI PERDU
        

        let endText = document.createElement("p")
        endText.textContent = " Vous Avez Perdu"
        let wordFind = document.createElement("p")
        wordFind.textContent = "le mot a trouver étais : " + wordGame
        let restart = document.createElement("button")
        restart.textContent = "recommencer"
        endScreen.appendChild(restart)
        endScreen.appendChild(endText)
        endScreen.appendChild(wordFind)
        
        
        // AU CLICK SUR RECOMMENCER, EFFACE TOUTES LES DONNEE ENTRER EN GAME PRECEDENTE ET RELANCE STARTGAME()
        
        restart.addEventListener("click", function () {
            choosenLetter.textContent = ""
            word.textContent = ""
            wrongTry = 0
            goodTry = 0
            man.innerHTML = '<img src="./assets/img/start.png">'
            endText.textContent = ""
            wordFind.textContent = ""
            restart.remove()
            hiddenWord = []
            startGame()
            console.log(wordGame);

            homeScreen.style.display = "none"
            gameScreen.style.display = "block"
            man.style.display = "block"
            word.style.display = "block"
            endScreen.style.display = "none"
        })
    }
    
    
    // CONDITION POUR GAGNER
    if (goodTry === wordGame.length) {        //---> SI LE NB DE GOODTRY ATTEINT LA LONGUEUR DU MOT ALORS GAGNER
        gameScreen.style.display = "none"
        word.style.display = "none"
        winScreen.style.display = "block"
        man.style.display = "none"
        
        //ECRAN DE FIN SI GAGNER
        // AU CLICK SUR RECOMMENCER, EFFACE TOUTES LES DONNEE ENTRER EN GAME PRECEDENTE ET RELANCE STARTGAME()
        
        let winText = document.createElement("p")
        winText.textContent = " VOUS AVEZ GAGNER !"
        winScreen.appendChild(winText)
        let restart = document.createElement("button")
        restart.textContent = "recommencer"
        winScreen.appendChild(restart)
        
        restart.addEventListener("click", function () {
            choosenLetter.textContent = ""
            word.textContent = ""
            wrongTry = 0
            goodTry = 0
            man.innerHTML = '<img src="./assets/img/start.png">'
            winText.textContent = ""
            restart.remove()
            hiddenWord = []
            startGame()
            console.log(wordGame);

            homeScreen.style.display = "none"
            gameScreen.style.display = "block"
            man.style.display = "block"
            word.style.display = "block"
            endScreen.style.display = "none"
        })
    }
        
}














