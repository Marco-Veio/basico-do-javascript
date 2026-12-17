// node <nome do arquivo>

let pontos = 10; // let é a palavra usada para declarar variáveis
pontos = 15; // a variavel pode receber um novo valor
console.log(pontos); // console.log mostra o valor no terminal

const escola = "SENAI"; // const para declarar constantes
// escola = "teste"; // o valor de uma constante não muda
console.log(escola);

let cidade; // declaração da variável
console.log(cidade); // aparece undefined

cidade = "Curitiba"; // atribuir valor
console.log(cidade); // aparece o valor

// declara a variável e já atribui um valor
let estado = "PR";
console.log(estado);

// const pais; // não pode declarar constante sem valor
const pais = "Brasil";
console.log(pais);

console.log("\n");
const nome = "Ana";
const idade = 17;
const altura = 1.65;
const matriculada = false;
let apelido;
const responsavel = null;

// typeof mostra o tipo da variável
console.log(typeof nome);
console.log(typeof idade);
console.log(typeof altura);
console.log(typeof matriculada);
console.log(typeof apelido);
console.log(typeof responsavel);

let valor = 42;
console.log(typeof valor);
valor = "quarenta e dois";
console.log(typeof valor);

console.log("\n");
// conversões de string para number
console.log(Number("42"));
console.log(+"42");
console.log(+"3.14");
console.log(+"3,14");
console.log(Number("3,14"));
console.log(parseInt("3,14"));
console.log(parseInt("3.14"));
console.log(parseFloat("3.14eu não sou um numero"));
console.log(parseFloat("3,14"));

// conversões de number para string
console.log(String(3.14));
console.log((100).toString());
console.log((3.14159265).toFixed(2));
console.log(+(3.14159265).toFixed(2));

// conversões para boolean
console.log(Boolean(7));
console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean("qualquer coisa inclusive 0"));

// conversões automaticas
console.log("5" + 2);
console.log("5" - 2);
console.log("5" * 2);

// concatenação de string
console.log("Oi, " + "mundo");
const n = "Marco";
console.log("Oi, " + n);
console.log(`Oi, ${n}! Você tem ${28} anos`);

// podemos fazer calculos ou códigos no template string
// ternário é a forma simplificada do if else
console.log(`Você é ${idade < 18 ? "menor" : "maior"} de idade`);
