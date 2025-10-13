// 01. Verificar se dois números são iguais tanto em valor quanto em tipo de dado.
function verificarNumero(numberOne, numberTwo){
     return numberOne === numberTwo;
}

// 02. Verificar se um número é Par ou ímpar.
function verificarParOuImpar(number) {
  if (number % 2 === 0) {
    return 'Par';
  } else {
    return 'Ímpar';
  }
  // return number % 2 === 0 ? 'Par' : 'Ímpar';
}

// 03. Transformar números em string.
function transformarNumeroEmString(number) {
  return number.toString();
}
let resultado = transformarNumeroEmString(5);
console.log(typeof resultado);

// 04. Número 'perfeito' é um termo para quando um número é igual a soma de todos seus divisores que não sejam o 1.
// Por exemplo: 28 é divisível por 2, 4, 7 e 14. A soma deles dá o próprio 28. 
// Um exemplo de um número "imperfeito" é 12, que é divisível por 2, 3, 4 e 6; e a soma destes é 15.
// Fazer uma função que determine se um número é perfeito

function verificarNumeroPerfeito(n){
     if (n <= 1){
          return false;
     }
     let somaDosDivisores = 0;
     for (let i = 1; i < n; i++){
          if (n % i === 0){
               somaDosDivisores += i;
          }
     }
     return somaDosDivisores === n; // Aqui ele compara os resiltados e devolve um boolean
}

// 05. Ordenação de números inteiros: receba um array desordenado, ordene eles em ordem crescente.
function ordenarNumeros(nums){
     const copiaOrdenada = [...nums].sort((a,b) => a -b); // o [...nums] mantém o array original intacto.
     return copiaOrdenada
}

// 06. Dado um array de núemros inteiros nums, retorne a soma de todos os números pares.
function somaPares(nums){
     let soma = 0;
     for (let i = 0; i < nums.length; i++){ //um laço que enquanro ele for menor queo tamanho do array, irá se repetir
          const numeroAtual = nums[i]; // o número atual é o número do array percorrido.
     }
     if (numeroAtual % 2 ===0){// Se o número atual for divisível por 2
          soma += numeroAtual // ele é adicionado a soma
     }
     return soma;
}

// 07. Teste de Ataque
// Em um combate de RPG, um jogador precisa verificar se seu ataque acertou o alvo. Crie uma função que receba três valores inteiros: o primeiro é o valorDado (resultado da rolagem de um dado de 20 lados), o segundo é o modificador (bônus de ataque do jogador) e o terceiro é a dificuldade (valor necessário para acertar o inimigo). Se a soma de valorDado + modificador for maior ou igual à dificuldade, o ataque acerta e a função retorna true. Caso contrário, retorna false.

function testeAtaque(valorDado, modificador, dificuldade){
     if (valorDado + modificador >= dificuldade){
          return true;
     } else{
          return false;
     }
}