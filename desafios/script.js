// Desafio 1: Validar entrada de quantidade
 if (isNaN(qtd) || qtd <= 0) {
        alert('Por favor, insira uma quantidade válida.');
        return;
    }

// Desafio 2: Conversão de String para Inteiro com uma função
function ConteverStringp(str) {
   return parseInt(str);
}
console.log(ConteverStringp("1234"));

// ============================================================

// Desafio 3: Calculadora
function calculadora(operacao, a, b) {
    switch (operacao) {
        case 'soma':
            return adicao(a, b);
        case 'subtracao':
            return subtracao(a, b);
        case 'multiplicacao':
            return multiplicacao(a, b);
        case 'divisao':
            return divisao(a, b);
        default:
            return "Operação inválida.";
    }
}

function soma (a,b) {
    return a+b;
}
function subtracao(a,b) {
 return a-b;   
}
function divisao(a,b) {
if (b> 0) {
    return a / b ;
}else{
    console.log('Não é possível dividir zero.');
}    

}
function multiplicacao(a, b) {
    return a * b;
}
let resultado = calculadora('soma', 5, 3);
console.log(resultado); 

// ================================================

// Desafio 4: Verificação de Números Pares e Ímpares
function imparPar(numero) {
    if (numero % 2 ==0) {
        console.log('O número é Par.');
    }else{
        console.log('O número é Impar.');
        
    }
}
//=====================================================

// Desafio 5: Conversão de Temperatura
function converterTemperatura(valor, escala) {
    if (escala.toLowerCase() === 'celsius') {
        return (valor * 9/5) + 32;  // Celsius para Fahrenheit
    } else if (escala.toLowerCase() === 'fahrenheit') {
        return (valor - 32) * 5/9;  // Fahrenheit para Celsius
    } else {
        return "Escala inválida";
    }
}

// Exemplo de uso
let temperaturaCelsius = 25;
let temperaturaFahrenheit = converterTemperatura(temperaturaCelsius, 'celsius');
console.log(temperaturaFahrenheit);