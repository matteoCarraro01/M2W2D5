// Carrello e sconti particolari

/*
Oggi il tuo compito è creare la logica per un sito di e-commerce che deve supportare sconti extra per utenti speciali.
A partire da una lista di prezzi, un utente e un costo di spedizione l'algoritmo deve determinare il costo totale del carrello.
ATTENZIONE! Gli argomenti di questa settimana sono cruciali per lo svolgimento di un lavoro di un developer (il 90% del dati che maneggerai saranno array di oggetti!!) quindi 
assicurati di COMPRENDERE la logica. Se ti trovi in difficolta', scrivi ad un membro del teaching staff! :) 

Se l'utente ha la proprietà "isAmbassador" con valore true, il carrello deve venire scontato del 30%, PRIMA di calcolare la spedizione (anche gli utenti speciali pagano le spedizioni).
Se l'utente ha la proprietà "isAmbassador" con valore false, il carrello NON deve venire scontato.
In entrambi i casi, la spedizione è gratuita per ogni carrello con costo superiore a 100. Altrimenti, aggiungi il valore fornito per coprire il costo della spedizione.

In basso troverai degli esempi di utenti, una lista prezzi e un costo fisso di spedizione.
Crea un array di utenti (usando .push) e stampa, per ogni utente (quindi con un loop) la frase "NOMEUTENTE COGNOMEUTENTE e' / non e' un ambassador" basandoti sui dati contenuti nell'oggetto. 
ES. L'utente Marco Rossi e' un ambassador, quindi la frase dovrebbe essere "Marco Rossi e' un ambassador"
Infine, crea un SECONDO array in cui inserirai SOLO gli ambassador.
*/

const marco = {
    name: "Marco",
    lastName: "Rossi",
    isAmbassador: true,
}

const paul = {
    name: "Paul",
    lastName: "Flynn",
    isAmbassador: false,
}

const amy = {
    name: "Amy",
    lastName: "Reed",
    isAmbassador: false,
}

const gigi = {
    name: "Gigi",
    lastName: "La Trottola",
    isAmbassador: true,
}
const prices = [34, 5, 2, 40, 10, 20, 100]
const shippingCost = 50
let utenteCheEffettuaLAcquisto = marco //cambia il valore qui per provare se il tuo algoritmo funziona!

let somma = 0;
for (let i = 0; i < prices.length; i++) {
    somma += prices[i]
}
//console.log(somma)



if (utenteCheEffettuaLAcquisto.isAmbassador) {
    somma = somma * 0.7;
    // console.log('sconto applicato');
}
//console.log('totale da pagare', somma);

if (somma <= 100) {
    somma = somma + shippingCost;
    //console.log('spedizione', somma);
}
console.log('prezzo totale e spedizione:', somma)
// let users = []
// users.push(amy, paul, marco)
// //users.plush(marco, amy, paul)
// //users.push(marco);
// console.log(users);

// for (let i = 0; i < users.length; i++) {
//     console.log(users[i].name + ' ' + users[i].lastName, ' Non è un Ambassador')
// }
// // if (users[i].name + ' ' + users[i].lastName) {
// //     console.log(' è un ambassador')
// // }
const users = [paul, amy, marco, gigi];

for (const u of users) {
    let status;
    if (u.isAmbassador) {
        status = 'è un ambassador';
    }
    else { status = 'non è un ambassador' }
    console.log(u.name, u.lastName, status);
}




