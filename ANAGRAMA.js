/*
 * Escribe una función que reciba dos palabras (String) y retorne
 * verdadero o falso (Bool) según sean o no anagramas.
 * - Un Anagrama consiste en formar una palabra reordenando TODAS
 *   las letras de otra palabra inicial.
 * - NO hace falta comprobar que ambas palabras existan.
 * - Dos palabras exactamente iguales no son anagrama.
 */


const a = 'alergia'
const b = 'galeria'

const anagrama = (pUno, pDos) => {
    const convertir = [...pUno].sort()
    const convertirDos = [...pDos].sort()

    convertir.join('') === convertirDos.join('') ? console.log('Es un anagrama') : console.log('No es un anagrama')
}

anagrama(a,b)