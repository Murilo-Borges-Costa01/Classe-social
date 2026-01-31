// ===============================
// FUNÇÃO PRINCIPAL (BOTÃO)
// ===============================
function calcularNivel() {

  // ----- CAPTURA DOS DADOS -----
  const idade = Number(document.getElementById('idade').value);
  const altura = Number(document.getElementById('altura').value);
  const peso = Number(document.getElementById('peso').value);
  const genero = document.getElementById('genero').value;
  const regiao = document.getElementById('regiao').value;
  const rendaSelecionada = Number(document.getElementById('renda').value);
const renda = converterRenda(rendaSelecionada);
  const escolaridade = document.getElementById('escolaridade').value;
  const investimento = document.getElementById('investimento').value;

  const scoreFinal =
  scoreRenda(renda, mediaRenda) +
  scoreEscolaridade(escolaridade, expectativaEscolaridade);

  // ----- VALIDAÇÃO -----
  if (!idade || !altura || !peso || !genero || !regiao || !renda || !escolaridade || !investimento) {
    alert('Por favor, preencha todos os campos');
    return;
  }

  // ===============================
  // IMC
  // ===============================
  function calcularIMC(altura, peso) {
    const alturaM = altura / 100;
    return peso / (alturaM * alturaM);
  }

  const imc = calcularIMC(altura, peso);
  let imcTexto = "";

  if (imc < 18.5) imcTexto = "Abaixo do peso";
  else if (imc < 24.9) imcTexto = "Peso ideal";
  else if (imc < 29.9) imcTexto = "Sobrepeso";
  else imcTexto = "Obesidade";

  // ===============================
  // ALTURA MÉDIA
  // ===============================
  function alturaMedia(genero, altura) {
    if (genero === "Homem") {
      return altura >= 173 ? "Altura acima da média" : "Altura abaixo da média";
    } else {
      return altura >= 160 ? "Altura acima da média" : "Altura abaixo da média";
    }
  }

  const alturaTexto = alturaMedia(genero, altura);

  // ===============================
  // RENDA MÉDIA POR REGIÃO / IDADE
  // ===============================
  const rendaMedia = {
    "14-17": { Norte: 600, Nordeste: 650, Sudeste: 900, Sul: 850, "Centro-Oeste": 800 },
    "18-24": { Norte: 1200, Nordeste: 1300, Sudeste: 1800, Sul: 1700, "Centro-Oeste": 1600 },
    "25-34": { Norte: 2000, Nordeste: 2200, Sudeste: 3200, Sul: 3000, "Centro-Oeste": 2900 },
    "35-44": { Norte: 2500, Nordeste: 2700, Sudeste: 4000, Sul: 3700, "Centro-Oeste": 3600 },
    "45-54": { Norte: 2600, Nordeste: 2800, Sudeste: 4100, Sul: 3800, "Centro-Oeste": 3700 },
    "55+": { Norte: 2000, Nordeste: 2200, Sudeste: 3200, Sul: 3000, "Centro-Oeste": 2900 }
  };

  function faixaEtaria(idade) {
    if (idade <= 17) return "14-17";
    if (idade <= 24) return "18-24";
    if (idade <= 34) return "25-34";
    if (idade <= 44) return "35-44";
    if (idade <= 54) return "45-54";
    return "55+";
  }

  // Converte o select de renda em valor médio real
function converterRenda(valor) {
  switch (valor) {
    case 0: return 0;
    case 1: return 1000;     // < 1.500
    case 2: return 2250;     // 1.500 - 3.000
    case 3: return 4500;     // 3.000 - 6.000
    case 4: return 9000;     // 6.000 - 12.000
    case 5: return 15000;    // acima de 12.000
    default: return 0;
  }
}

  function nivelSocial(renda, idade, regiao) {
    const faixa = faixaEtaria(idade);
    const media = rendaMedia[faixa][regiao];
    const proporcao = renda / media;

    if (proporcao >= 1.5) return "Renda muito acima da média";
    if (proporcao >= 1.1) return "Renda acima da média";
    if (proporcao >= 0.9) return "Renda dentro da média";
    if (proporcao >= 0.6) return "Renda abaixo da média";
    return "Renda muito abaixo da média";
  }

  const rendaTexto = nivelSocial(renda, idade, regiao);

  // ===============================
  // ESCOLARIDADE
  // ===============================
  const nivelEscolaridade = {
    "1": 1,
    "2": 2,
    "3": 4,
    "4": 6,
    "5": 7
  };

  const escolaridadeMedia = {
    Norte: { min: 3, max: 4 },
    Nordeste: { min: 4, max: 4 },
    Sudeste: { min: 4, max: 6 },
    Sul: { min: 4, max: 6 },
    "Centro-Oeste": { min: 4, max: 6 }
  };

  function nivelEscolaridadeSocial(escolaridade, regiao) {
    const nivel = nivelEscolaridade[escolaridade];
    const media = escolaridadeMedia[regiao];

    if (nivel > media.max) return "Escolaridade acima da média";
    if (nivel < media.min) return "Escolaridade abaixo da média";
    return "Escolaridade dentro da média";
  }

  const escolaridadeTexto = nivelEscolaridadeSocial(escolaridade, regiao);

function scoreRenda(renda, media) {
  const proporcao = renda / media;

  if (proporcao >= 2) return 70;
  if (proporcao >= 1.5) return 60;
  if (proporcao >= 1.1) return 50;
  if (proporcao >= 0.9) return 40;
  if (proporcao >= 0.7) return 30;
  return 20;
}



function scoreEscolaridade(escolaridade, expectativa) {
  const niveis = ['fundamental', 'medio_incompleto', 'medio_completo', 'superior'];

  const pessoa = niveis.indexOf(escolaridade);
  const esperado = niveis.indexOf(expectativa);

  if (pessoa > esperado) return 30;
  if (pessoa === esperado) return 25;
  if (pessoa === esperado - 1) return 20;
  return 10;
}


function classeSocial(score) {
  if (score >= 90) return 'Classe S';
  if (score >= 80) return 'Classe A';
  if (score >= 65) return 'Classe B';
  if (score >= 50) return 'Classe C';
  if (score >= 35) return 'Classe D';
  if (score >= 20) return 'Classe E';
  return 'Classe F';
}


  // ===============================
  // RESULTADO FINAL NA TELA
  // ===============================
  document.querySelector('.resultado').innerText = "Análise concluída";

  document.querySelector('.explicacao').innerText =
    `${imcTexto} • ${alturaTexto}
${rendaTexto}
${escolaridadeTexto}`;

  document.querySelector('.pronto').innerText = "Resultado gerado com sucesso";
}



