function calcularNivel() {
    const idade=document.getElementById('idade').value;
    const altura=document.getElementById('altura').value;
    const peso=document.getElementById('peso').value;
    const genero=document.getElementById('genero').value;
    const regiao=document.getElementById('regiao').value;
    const renda=document.getElementById('renda').value;
    const escolaridade=document.getElementById('escolaridade').value;
    const investimento=document.getElementById('investimento').value;

if (!renda || !escolaridade || !investimento || !regiao || !genero || !idade || !altura || !peso) {
        alert('Por favor, preencha todos os campos');
        return;
      }

function imc(altura, peso) {

let alturaM = altura / 100;

let imc = peso / (alturaM * alturaM);

return imc;

}

if (imc < 18.5) {
    return 'Você está abaixo do peso';
}
else if (imc >= 18.5 && imc < 24.9) {
    return 'Você está no peso ideal';
}
else if (imc >= 25 && imc < 29.9) {
    return 'Você está com Sobrepeso';
}
else {
    return 'Você está Obeso';
}

function alturaMedia(genero, altura) {
if (genero === 'Homem' && altura === '173' || genero === 'Mulher' && altura === '160') {
    return 'Sua altura esta na media';
}
else if (genero === 'Homem' && altura >173 || genero === 'Mulher' && altura >160) {
    return 'Sua altura está acima da média';
}
else{
    return 'Sua altura está abaixo da média';
}

return alturaMedia;
}

// Essa parte a IA ajudou para me poupar tempo
const rendaMedia = {
  "14-17": {
    Norte: 600,
    Nordeste: 650,
    Sudeste: 900,
    Sul: 850,
    "Centro-Oeste": 800
  },
  "18-24": {
    Norte: 1200,
    Nordeste: 1300,
    Sudeste: 1800,
    Sul: 1700,
    "Centro-Oeste": 1600
  },
  "25-34": {
    Norte: 2000,
    Nordeste: 2200,
    Sudeste: 3200,
    Sul: 3000,
    "Centro-Oeste": 2900
  },
  "35-44": {
    Norte: 2500,
    Nordeste: 2700,
    Sudeste: 4000,
    Sul: 3700,
    "Centro-Oeste": 3600
  },
  "45-54": {
    Norte: 2600,
    Nordeste: 2800,
    Sudeste: 4100,
    Sul: 3800,
    "Centro-Oeste": 3700
  },
  "55+": {
    Norte: 2000,
    Nordeste: 2200,
    Sudeste: 3200,
    Sul: 3000,
    "Centro-Oeste": 2900
  }
};


function faixaEtaria(idade) {
  if (idade <= 17) return "14-17";
  if (idade <= 24) return "18-24";
  if (idade <= 34) return "25-34";
  if (idade <= 44) return "35-44";
  if (idade <= 54) return "45-54";
  return "55+";
}

function nivelSocial(renda, idade, regiao) {
  const faixa = faixaEtaria(idade);
  const media = rendaMedia[faixa][regiao];

  if (!media) {
    return "Dados insuficientes para análise.";
  }

  const proporcao = renda / media;

  if (proporcao >= 1.5) {
    return "Sua renda está MUITO acima da média para sua idade e região.";
  } 
  else if (proporcao >= 1.1) {
    return "Sua renda está acima da média para sua idade e região.";
  } 
  else if (proporcao >= 0.9) {
    return "Sua renda está dentro da média da sua faixa etária e região.";
  } 
  else if (proporcao >= 0.6) {
    return "Sua renda está abaixo da média para sua idade e região.";
  } 
  else {
    return "Sua renda está muito abaixo da média da sua faixa etária.";
  }
}

const nivelEscolaridade = {
  "Fundamental incompleto": 1,
  "Fundamental completo": 2,
  "Médio incompleto": 3,
  "Médio completo": 4,
  "Superior incompleto": 5,
  "Superior completo": 6,
  "Pós-graduação": 7
};

const escolaridadeMedia = {
  Norte: {
    min: nivelEscolaridade["Médio incompleto"],
    max: nivelEscolaridade["Médio completo"]
  },
  Nordeste: {
    min: nivelEscolaridade["Médio completo"],
    max: nivelEscolaridade["Médio completo"]
  },
  Sudeste: {
    min: nivelEscolaridade["Médio completo"],
    max: nivelEscolaridade["Superior completo"]
  },
  Sul: {
    min: nivelEscolaridade["Médio completo"],
    max: nivelEscolaridade["Superior completo"]
  },
  "Centro-Oeste": {
    min: nivelEscolaridade["Médio completo"],
    max: nivelEscolaridade["Superior completo"]
  }
};

function nivelEscolaridadeSocial(escolaridadeUsuario, regiao) {
  const nivelUsuario = nivelEscolaridade[escolaridadeUsuario];
  const media = escolaridadeMedia[regiao];

  if (!nivelUsuario || !media) {
    return "Não foi possível avaliar sua escolaridade.";
  }

  if (nivelUsuario > media.max) {
    return "Sua escolaridade está ACIMA da média da sua região.";
  } 
  else if (nivelUsuario < media.min) {
    return "Sua escolaridade está ABAIXO da média da sua região.";
  } 
  else {
    return "Sua escolaridade está dentro da média da sua região.";
  }
}

return render(calcularNivel)



}