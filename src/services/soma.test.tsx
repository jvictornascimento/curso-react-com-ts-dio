import { multiplicacao, soma } from "./soma";

describe('soma', () => {
    it('deve retornar o número incrementado em 1', () => {       
        expect(soma(2)).toBe(3);
        expect(soma(-1)).toBe(0);
        expect(soma(0)).toBe(1);
    }
)})

describe('multiplicacao', () => {
    it('deve retornar o número multiplicado por 5', () => { 
        const value = multiplicacao(2, 5);
        expect(value).toBe(10);
    
    })
})

describe('multiplicacao', () => {
    it('deve retornar o número multiplicado por 5', () => { 
        const value = multiplicacao(2, 4);
        expect(value).toBe('Multiplicador não aceito');
    })
})
