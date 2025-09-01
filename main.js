import { lunghezza } from './script.js';
import { checknum } from './script2.js';
import { carspeciali } from './script3.js';
import { maiuscole } from './script4.js';


let password = prompt("Inserisci la tua password: ");

if (lunghezza(password) && checknum(password) && carspeciali(password) && maiuscole(password)) {
    console.log("Password sicura, puoi proseguire");
} else {
    console.log("Password non sicura, riprova");
}