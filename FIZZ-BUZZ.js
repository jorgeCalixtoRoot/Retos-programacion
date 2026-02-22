/*
 * Escribe un programa que muestre por consola (con un print) los
 * números de 1 a 100 (ambos incluidos y con un salto de línea entre
 * cada impresión), sustituyendo los siguientes:
 * - Múltiplos de 3 por la palabra "fizz".
 * - Múltiplos de 5 por la palabra "buzz".
 * - Múltiplos de 3 y de 5 a la vez por la palabra "fizzbuzz".
 */

for (let i = 0; i < 100; i++) {
    let entreTres = i % 3 === 0
    let entreCinco = i % 5 === 0
    
    if( entreTres && entreCinco) { console.log('fizzbuzz')} 
    else if ( entreTres ) { console.log('fizz') } 
    else if ( entreCinco ) { console.log('buzz') }
    else { console.log(i) }
}
