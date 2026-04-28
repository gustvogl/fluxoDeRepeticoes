const menu = 1; // Altere para navegar entre os exercícios (1 a 10)

switch (menu) {
    // --- FÁCEIS ---
    case 1: 
    console.log("Executando Ex 1..."); 
    listarNomes(); 
    break;

    case 2:
    console.log("Executando Ex 2...");
    omarValores(); 
    break;

    case 3: ("Executando Ex 3...");
    exibirPessoa(); 
    break;

    case 4: ("Executando Ex 4...");
    contarPropriedades(); 
    break;
    
    // --- MÉDIOS ---
    case 5: ("Executando Ex 5...");
    concatenarNomes(); 
    break;

    case 6: ("Executando Ex 6...");
    tiposDeDados(); 
    break;

    case 7: ("Executando Ex 7...");
    atualizarIdades(); 
    break;

    case 8: ("Executando Ex 8...");
    objetoParaArray(); 
    break;
    
    // --- DIFÍCEIS ---
    case 9: ("Executando Ex 9...");
    valoresUnicos(); 
    break;

    case 10: ("Executando Ex 10...");
    contarCaracteres(); 
    break;

    default: console.log("Selecione um exercício de 1 a 10.");
}

// ==========================
//      FUNÇÕES FÁCEIS
// ==========================

function listarNomes() {
    const nomes = ["Ana", "Bia", "Caio", "Duda", "Elias"];
    for (const nome of nomes) {
        console.log(nome);
    }
}

function somarValores() {
    const numeros = [10, 20, 30, 40];
    let total = 0;
    for (const num of numeros) {
        total += num;
    }
    console.log(`Total da soma: ${total}`);
}

function exibirPessoa() {
    const pessoa = { nome: "Lucas", idade: 25, cidade: "Sorocaba" };
    for (const chave in pessoa) {
        console.log(`${chave}: ${pessoa[chave]}`);
    }
}

function contarPropriedades() {
    const carro = { marca: "Fiat", modelo: "Uno", ano: 2010, cor: "Prata" };
    let contador = 0;
    for (const prop in carro) {
        contador++;
    }
    console.log(`O objeto tem ${contador} propriedades.`);
}

// ==========================
//      FUNÇÕES MÉDIAS
// ==========================

function concatenarNomes() {
    const nomes = ["João", "Maria", "José"];
    let resultado = "";
    for (const nome of nomes) {
        resultado += (resultado === "" ? "" : ", ") + nome;
    }
    console.log(resultado);
}

function tiposDeDados() {
    const misto = ["Texto", 123, true, { id: 1 }, [1, 2]];
    for (const item of misto) {
        console.log(`O valor "${item}" é do tipo: ${typeof item}`);
    }
}

function atualizarIdades() {
    const usuarios = { Tiago: 20, Fernanda: 30, Roberto: 45 };
    for (const nome in usuarios) {
        usuarios[nome] += 1;
    }
    console.log("Idades atualizadas:", usuarios);
}

function objetoParaArray() {
    const configs = { tema: "escuro", idioma: "pt-br", volume: 80 };
    const listaStrings = [];
    for (const chave in configs) {
        listaStrings.push(`${chave}: ${configs[chave]}`);
    }
    console.log(listaStrings);
}

// ==========================
//      FUNÇÕES DIFÍCEIS
// ==========================

function valoresUnicos() {
    const duplicados = [1, 2, 2, 3, 4, 4, 4, 5];
    const unicos = new Set();
    
    for (const valor of duplicados) {
        unicos.add(valor);
    }
    console.log(`Existem ${unicos.size} valores únicos.`);
}

function contarCaracteres() {
    const frase = "javascript eh legal"; // Pode usar prompt() se estiver no navegador
    const contagem = {};

    for (const letra of frase) {
        if (letra === " ") continue; // Pula espaços
        
        // Se a letra já existe no objeto, soma 1. Se não, inicia com 1.
        contagem[letra] = contagem[letra] ? contagem[letra] + 1 : 1;
    }
    console.log("Contagem de letras:", contagem);
}