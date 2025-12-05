
import { describe, it } from 'vitest';
import titleCase from '../helper/titleCase'
import divide from '../helper/divide'
import isapple from '../helper/isapple'

describe('titleCase', () => {
        it('debe retornar un string', () => {   //Compruebo si la ejecuación de la función titleCase pasándole cualquier
                //valor de string me devuelve un string
                const result = titleCase('Un valor');
                expect(typeof result).toBe('string')
        })

        it('debe retornar el string transformado', () => {
                const result = titleCase('es una string chiquitita');
                expect(result).toBe('Es Una String Chiquitita');

        })

        // Mi propio test adicional :p
        it('debe retornar un string vacío si se le pasa un string vacío', () => {
                const result = titleCase('');
                expect(result).toBe('');
        })


});
// Para la función divide
describe('divide', () => {
        it('debe retornar un número', () => {
                const result = divide(4, 2);   // caso de ejemplo
                expect(typeof result).toBe('number');
        })


        // Dos tests para ambos parámetros que no son numéricos
        it('debe retornar null si el primer parámetro es una string', () => {
                const result = divide('esto es una string', 6);
                expect(result).toBe(null);
        })

        it('debe retornar null si el segundo parámetro es una string', () => {
                const result = divide(7, 'esto es una string');
                expect(result).toBe(null);
        })

        it('debe retornar la división correcta de 10 y 2', () => {
                const result = divide(10, 2);
                expect(result).toBe(5); // Porque 10 entre 2 es 5, listo.
        })

        it('debe retornar la división correcta de 10 y 4', () => {
                const result = divide(10, 4);
                expect(result).toBe(2.5); // Porque 10 entre 4 es 2.5
        })

        it('debe retornar null si divide por cero', () => {
                const result = divide(67, 0);
                expect(result).toBe(null);
        })
})

describe('isapple', () => {
        it('debe retornar un booleano', () => {
                const result = isapple('manzana');
                expect(typeof result).toBe('boolean');
        })

        it('debe retornar true si la string es manzana', () => {
                const result = isapple('manzana');
                expect(result).toBe(true);
        })

        it('debe retornar false si la string no es manzana', () => {
                const result = isapple('banana');
                expect(result).toBe(false);
        })
})