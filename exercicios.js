// Básico — Maior de idade
const idade = 17;
const resultadoMaiorIdade = idade >= 18 ? "Maior de idade" : "Menor de idade";
console.log(resultadoMaiorIdade); 

// Básico — Número par ou ímpar
const numero = 7;
const resultadoParOuImpar = numero % 2 === 0 ? "Par" : "Ímpar";
console.log(resultadoParOuImpar); 

// Intermediário — Situação do aluno (ternário encadeado)
const nota = 6.5;
const situacaoAluno = nota >= 7 ? "Aprovado" : (nota >= 5 ? "Recuperação" : "Reprovado");
console.log(situacaoAluno); 

// Intermediário — Desconto
const valorCompra = 120;
const valorFinal = valorCompra >= 100 ? valorCompra * 0.9 : valorCompra;
console.log(valorFinal); 

// Intermediário — Texto condicional
const logado = false;
const mensagemLogin = logado ? "Bem-vindo!" : "Faça login para continuar";
console.log(mensagemLogin); 

// 🔥 EXERCÍCIO BRABO — Ternário + Array + Lógica
const usuarios = [
  { nome: "Ana", ativo: true },
  { nome: "Carlos", ativo: false },
  { nome: "Bruna", ativo: true }
];

const resultadoUsuarios = usuarios.map(usuario => 
  `${usuario.nome} - ${usuario.ativo ? "Ativo" : "Inativo"}`
);

console.log(resultadoUsuarios);