/*let nom = "Babas,junior"
let age = "17 , 18"
let classe = "s4"
let moyenne = 6.90
console.log(`Notregroupe : ${nom} , notre age ; ${age} , notre classe : ${classe} , notre moyenne : ${(moyenne).toFixed(2)}`)

let a = 15
let b = 4
console.log(`la somme ${a+b}, la difference ${a-b}, le produit ${a*b}, le quotient ${a/b},(%) elle sert a donner le reste de la division ${a%b}`)
*/

/*partie III*/
/*
let nombre = Number(prompt(`entrez un nombre paire svp :`))

if (nombre % 2 === 0 ){
    console.log(`C'est un nombre paire`)
}
else {
    console.log(`Elle est impaire`)
}


let note = Number(prompt(`Entrez votre note svp :`))

switch(true){
    case(note >= 80 && note <= 100):
    console.log(`Excellent`)
    break

    case(note >= 70 && note <= 79):
    console.log(`Bien`)
    break

    case(note >= 60 && note <= 69):
    console.log(`Passable`)
    break

    case(note < 60 ):
    console.log(`Echec`)
    break

    default:
        console.log(`Erreur`)
}
        */

/*Boucles */

/*
for (i = 1 ; i <= 20 ; i++){
console.log(i)
}

for (i = 2 ; i <= 20 ; i+=2){
    console.log(i)
}


let note = Number(prompt(`Entrez un chiffre  svp :`))

for (i = 1 ; i <= 10 ; i++){
    console.log(`${note} * ${i} = ${note * i}`)

    
}
*/

/*foctions 
function estpair(nombre){
    
    if (nombre % 2 === 0){
        console.log(`il est paire `)
    }
    else {
        console.log(`non `)
    }
    return "nombre"
    console.log(nombre)
}
let nombre = Number(prompt(`un nombre svp`))
estpair(nombre);



function moyenne(note1,note2,not3){
    
    
    
}
let note1 = Number(prompt(`Entrez un nombre  svp :`))
    let note2 = Number(prompt(`Entrez un nombre  svp :`))
    let note3 = Number(prompt(`Entrez un nombre  svp :`))
let note4 = note1 + note2 + note3
let moyenne = note4 / 30
console.log(moyenne)

*/
/* tableaux*/
/*
let note = [65,78,90,55,82]
console.log(note[0])
console.log(note[4])
console.log(note.length)
note.push (75)
console.log(note)
note.shift()
console.log(note)
*/

let note1 = Number(prompt(`Entrez votre note svp :`))
let note2 = Number(prompt(`Entrez votre note svp :`))
let note3 = Number(prompt(`Entrez votre note svp :`))
let note4 = Number(prompt(`Entrez votre note svp :`))
let note5 = Number(prompt(`Entrez votre note svp :`))
let moyenne = ((note1 + note2 + note3 + note4 + note5) / 50) * 10
console.log(`${note1},${note2},${note3},${note4},${note5}, la moyenne est :${(moyenne).toFixed(0)}`)
mention = moyenne
if (mention >= 70 && mention<= 99){
    console.log(`Exellent`)
}
else if (mention >= 65 && mention <= 69){
    console.log(`Tres bien`)
}
else if (mention <= 50 ){
    console.log(`Mediocre`)
}
else {
    console.log(`Erreur`)
}

certificat = mention 
if (mention >= 70 && mention<= 99 || mention >= 65 && mention <= 69){
    console.log(`Vous avez obtenue votre certificat`)

}
