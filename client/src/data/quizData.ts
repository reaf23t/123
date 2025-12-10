export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    a: string;
    b: string;
    c: string;
    d: string;
  };
  correctAnswer: 'a' | 'b' | 'c' | 'd';
  explanation: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Um corpo possui prótons = 20 e elétrons = 20. Podemos afirmar que esse corpo está:",
    options: {
      a: "Eletrizado positivamente",
      b: "Eletrizado negativamente",
      c: "Eletricamente neutro",
      d: "Com excesso de prótons livres"
    },
    correctAnswer: 'c',
    explanation: "Quando o número de prótons é igual ao número de elétrons, o corpo está eletricamente neutro, pois as cargas positivas e negativas se equilibram."
  },
  {
    id: 2,
    question: "Ao esfregar uma barra de plástico em um tecido de lã, observa-se que a barra passa a atrair pequenos pedaços de papel. Isso ocorre porque a barra ficou eletrizada negativamente, pois:",
    options: {
      a: "A barra perde prótons para o tecido",
      b: "A barra ganha elétrons do tecido",
      c: "A barra perde elétrons para o tecido",
      d: "O tecido perde prótons para a barra"
    },
    correctAnswer: 'b',
    explanation: "Na eletrização por atrito, quando a barra ganha elétrons do tecido, ela fica eletrizada negativamente. Prótons não se movem entre materiais, apenas elétrons."
  },
  {
    id: 3,
    question: "Um corpo recebeu 6 × 10⁹ elétrons. Sabendo que a carga de um elétron é -1,6 × 10⁻¹⁹ C, qual é a carga adquirida pelo corpo?",
    options: {
      a: "-9,6 × 10⁻¹⁰ C",
      b: "-9,6 × 10⁻⁹ C",
      c: "9,6 × 10⁻¹⁰ C",
      d: "9,6 × 10⁻⁹ C"
    },
    correctAnswer: 'b',
    explanation: "Q = n × e = 6 × 10⁹ × (-1,6 × 10⁻¹⁹) = -9,6 × 10⁻⁹ C. O corpo fica negativo porque recebeu elétrons."
  },
  {
    id: 4,
    question: "Quando um corpo eletrizado negativamente toca outro corpo neutro, o que geralmente acontece?",
    options: {
      a: "O corpo neutro ganha prótons do corpo eletrizado",
      b: "O corpo neutro perde prótons",
      c: "Nada acontece, pois cargas não se movimentam",
      d: "O corpo neutro ganha elétrons, tornando-se negativo"
    },
    correctAnswer: 'd',
    explanation: "Na eletrização por contato, elétrons do corpo eletrizado negativamente se transferem para o corpo neutro, tornando-o também negativo."
  },
  {
    id: 5,
    question: "Um corpo neutro é aproximado (sem encostar) de uma esfera carregada negativamente. Depois, a extremidade oposta do corpo neutro é ligada ao solo. O que ocorre com o corpo neutro?",
    options: {
      a: "Ele perde elétrons para a terra",
      b: "Ele ganha elétrons da terra",
      c: "Ele ganha prótons da esfera",
      d: "Nada acontece, pois indução não funciona com cargas negativas"
    },
    correctAnswer: 'a',
    explanation: "Na eletrização por indução, a esfera negativa repele elétrons do corpo neutro. Ao ligar ao solo, esses elétrons saem para a terra, deixando o corpo positivo."
  },
  {
    id: 6,
    question: "Se um corpo possui excesso de elétrons, pode-se afirmar que ele está:",
    options: {
      a: "Eletrizado positivamente",
      b: "Eletrizado negativamente",
      c: "Neutro",
      d: "Sem carga elétrica"
    },
    correctAnswer: 'b',
    explanation: "Excesso de elétrons significa mais elétrons (negativos) do que prótons (positivos), resultando em carga negativa."
  },
  {
    id: 7,
    question: "Para que ocorra eletrização por contato:",
    options: {
      a: "Os corpos devem encostar para que haja transferência de elétrons",
      b: "Os corpos devem apenas se aproximar",
      c: "É necessária a presença de um fio terra",
      d: "Os corpos precisam ser esfregados"
    },
    correctAnswer: 'a',
    explanation: "A eletrização por contato requer contato direto entre os corpos para que haja transferência de elétrons."
  },
  {
    id: 8,
    question: "Na eletrização por atrito, o que acontece?",
    options: {
      a: "Transferência de elétrons entre materiais diferentes",
      b: "Perda ou ganho de prótons",
      c: "Deslocamento de prótons entre os materiais",
      d: "Transformação de cargas positivas em negativas"
    },
    correctAnswer: 'a',
    explanation: "Na eletrização por atrito, elétrons são transferidos de um material para outro devido ao atrito entre eles."
  },
  {
    id: 9,
    question: "Um corpo perde 2 × 10¹⁰ elétrons. Considerando a carga elementar igual a 1,6 × 10⁻¹⁹ C, qual é a nova carga do corpo?",
    options: {
      a: "-3,2 × 10⁻⁹ C",
      b: "3,2 × 10⁻⁹ C",
      c: "-3,2 × 10⁻¹⁰ C",
      d: "3,2 × 10⁻¹⁰ C"
    },
    correctAnswer: 'b',
    explanation: "Q = n × e = 2 × 10¹⁰ × 1,6 × 10⁻¹⁹ = 3,2 × 10⁻⁹ C. O corpo fica positivo porque perdeu elétrons."
  },
  {
    id: 10,
    question: "Em um processo de indução, o corpo indutor é aproximado de um corpo neutro. Qual é a principal característica desse tipo de eletrização?",
    options: {
      a: "Exige toque direto entre os corpos",
      b: "Não há separação de cargas",
      c: "O corpo neutro é carregado sem contato físico",
      d: "Apenas prótons se movimentam"
    },
    correctAnswer: 'c',
    explanation: "A eletrização por indução ocorre sem contato físico. O corpo indutor causa separação de cargas no corpo neutro, que é então aterrado para fixar a carga."
  },
  {
    id: 11,
    question: "Qual a carga elétrica de um próton?",
    options: {
      a: "Positiva",
      b: "Negativa",
      c: "Neutra",
      d: "Variável"
    },
    correctAnswer: 'a',
    explanation: "Um próton possui carga elétrica positiva, com valor de +1,6 × 10⁻¹⁹ C."
  },
  {
    id: 12,
    question: "Um corpo eletrizado positivamente possui:",
    options: {
      a: "Mais elétrons do que prótons",
      b: "Mais prótons do que elétrons",
      c: "Menos elétrons do que prótons",
      d: "Número igual de prótons e elétrons"
    },
    correctAnswer: 'c',
    explanation: "Um corpo eletrizado positivamente tem menos elétrons do que prótons, pois perdeu elétrons."
  },
  {
    id: 13,
    question: "Qual é a unidade de medida da carga elétrica no Sistema Internacional?",
    options: {
      a: "Ampère (A)",
      b: "Coulomb (C)",
      c: "Volt (V)",
      d: "Ohm (Ω)"
    },
    correctAnswer: 'b',
    explanation: "O Coulomb (C) é a unidade de medida da carga elétrica no Sistema Internacional de Unidades."
  },
  {
    id: 14,
    question: "A carga elementar (e) vale aproximadamente:",
    options: {
      a: "1,6 × 10⁻¹⁹ C",
      b: "1,6 × 10⁻¹² C",
      c: "3,2 × 10⁻¹⁹ C",
      d: "6,0 × 10²³ C"
    },
    correctAnswer: 'a',
    explanation: "A carga elementar é a carga de um elétron ou próton, com valor de aproximadamente 1,6 × 10⁻¹⁹ C."
  },
  {
    id: 15,
    question: "Qual é a principal diferença entre eletrização por atrito e eletrização por contato?",
    options: {
      a: "Na eletrização por atrito há movimento de prótons",
      b: "Na eletrização por contato há movimento de elétrons",
      c: "Na eletrização por atrito há movimento entre materiais diferentes, enquanto no contato há transferência direta",
      d: "Não há diferença entre elas"
    },
    correctAnswer: 'c',
    explanation: "Na eletrização por atrito, o movimento ocorre entre materiais diferentes durante o atrito. Na eletrização por contato, há transferência direta de elétrons entre corpos em contato."
  },
  {
    id: 16,
    question: "Quando dois corpos de mesmas dimensões, um eletrizado e outro neutro, entram em contato, qual é a carga final de cada um?",
    options: {
      a: "Um fica com toda a carga e o outro permanece neutro",
      b: "Ambos ficam com metade da carga inicial do corpo eletrizado",
      c: "Um fica positivo e o outro negativo",
      d: "Ambos ficam neutros"
    },
    correctAnswer: 'b',
    explanation: "Quando corpos de mesmas dimensões entram em contato, a carga se distribui igualmente entre eles. Q final = (Q inicial) / 2 para cada corpo."
  },
  {
    id: 17,
    question: "Um corpo ganhou 5 × 10¹⁸ elétrons. Qual é sua carga final? (e = 1,6 × 10⁻¹⁹ C)",
    options: {
      a: "-0,8 C",
      b: "-8,0 × 10⁻¹ C",
      c: "-8,0 × 10⁻² C",
      d: "-8,0 × 10⁻³ C"
    },
    correctAnswer: 'c',
    explanation: "Q = n × e = 5 × 10¹⁸ × (-1,6 × 10⁻¹⁹) = -8,0 × 10⁻² C = -0,08 C"
  },
  {
    id: 18,
    question: "Qual é o papel do aterramento na eletrização por indução?",
    options: {
      a: "Aumentar a carga do corpo indutor",
      b: "Permitir que elétrons saiam ou entrem do corpo induzido",
      c: "Impedir a eletrização do corpo induzido",
      d: "Neutralizar a carga do corpo indutor"
    },
    correctAnswer: 'b',
    explanation: "O aterramento permite que elétrons se movam livremente entre o corpo induzido e a terra, fixando a carga no corpo induzido."
  },
  {
    id: 19,
    question: "Qual é a relação entre a Lei de Du Fay e a eletrização?",
    options: {
      a: "A Lei de Du Fay explica como os corpos se eletrizam",
      b: "A Lei de Du Fay descreve a interação entre cargas elétricas",
      c: "A Lei de Du Fay determina a quantidade de carga transferida",
      d: "Não há relação entre elas"
    },
    correctAnswer: 'b',
    explanation: "A Lei de Du Fay descreve que cargas de mesmo sinal se repelem e cargas de sinais contrários se atraem, explicando a interação entre cargas elétricas."
  },
  {
    id: 20,
    question: "O que significa dizer que um corpo está 'eletricamente neutro'?",
    options: {
      a: "O corpo não possui prótons",
      b: "O corpo não possui elétrons",
      c: "O número de prótons é igual ao número de elétrons",
      d: "O corpo não possui nêutrons"
    },
    correctAnswer: 'c',
    explanation: "Um corpo eletricamente neutro tem o número de prótons (cargas positivas) igual ao número de elétrons (cargas negativas)."
  },
  {
    id: 21,
    question: "Qual é a diferença entre um nêutron e um elétron?",
    options: {
      a: "O nêutron é positivo e o elétron é negativo",
      b: "O nêutron não possui carga e o elétron possui carga negativa",
      c: "O nêutron é maior que o elétron",
      d: "Não há diferença entre eles"
    },
    correctAnswer: 'b',
    explanation: "O nêutron não possui carga elétrica, enquanto o elétron possui carga negativa (-1,6 × 10⁻¹⁹ C)."
  },
  {
    id: 22,
    question: "Quando um pente é esfregado no cabelo e depois atrai pequenos pedaços de papel, qual tipo de eletrização ocorreu?",
    options: {
      a: "Eletrização por contato",
      b: "Eletrização por indução",
      c: "Eletrização por atrito",
      d: "Eletrização por aterramento"
    },
    correctAnswer: 'c',
    explanation: "O pente e o cabelo são materiais diferentes que se eletrizam por atrito, transferindo elétrons entre eles."
  },
  {
    id: 23,
    question: "Um corpo A tem carga +8 C e um corpo B tem carga -2 C. Após entrarem em contato, qual é a carga de cada um (considerando mesmas dimensões)?",
    options: {
      a: "A: +8 C, B: -2 C",
      b: "A: +3 C, B: +3 C",
      c: "A: +6 C, B: 0 C",
      d: "A: 0 C, B: 0 C"
    },
    correctAnswer: 'b',
    explanation: "Carga total = +8 + (-2) = +6 C. Dividindo igualmente: cada corpo fica com +3 C."
  },
  {
    id: 24,
    question: "Qual é a característica principal da eletrização por indução?",
    options: {
      a: "Requer contato direto entre os corpos",
      b: "Ocorre sem contato físico entre os corpos",
      c: "Envolve movimento de prótons",
      d: "Resulta em cargas de mesmo sinal nos dois corpos"
    },
    correctAnswer: 'b',
    explanation: "A eletrização por indução é caracterizada pela ausência de contato físico entre os corpos. A carga é transferida através de indução eletrostática."
  },
  {
    id: 25,
    question: "Se um corpo perde 3 × 10¹⁹ elétrons, qual é sua carga final? (e = 1,6 × 10⁻¹⁹ C)",
    options: {
      a: "-4,8 C",
      b: "+4,8 C",
      c: "-4,8 × 10⁻¹ C",
      d: "+4,8 × 10⁻¹ C"
    },
    correctAnswer: 'b',
    explanation: "Q = n × e = 3 × 10¹⁹ × 1,6 × 10⁻¹⁹ = 4,8 C. O corpo fica positivo porque perdeu elétrons."
  },
  {
    id: 26,
    question: "Qual é a relação entre energia e eletricidade?",
    options: {
      a: "A eletricidade é um tipo de energia",
      b: "A energia é um tipo de eletricidade",
      c: "Não há relação entre elas",
      d: "A eletricidade consome energia"
    },
    correctAnswer: 'a',
    explanation: "A eletricidade é um tipo de energia relacionada ao movimento de elétrons e cargas elétricas."
  },
  {
    id: 27,
    question: "O que acontece quando um corpo eletrizado positivamente se aproxima de um corpo eletrizado negativamente?",
    options: {
      a: "Eles se repelem",
      b: "Eles se atraem",
      c: "Nada acontece",
      d: "Um neutraliza o outro instantaneamente"
    },
    correctAnswer: 'b',
    explanation: "De acordo com a Lei de Du Fay, cargas de sinais contrários se atraem."
  },
  {
    id: 28,
    question: "Qual é a carga de um nêutron?",
    options: {
      a: "Positiva",
      b: "Negativa",
      c: "Nula (zero)",
      d: "Variável"
    },
    correctAnswer: 'c',
    explanation: "Um nêutron não possui carga elétrica, sua carga é nula."
  },
  {
    id: 29,
    question: "Quando dois corpos eletricamente neutros são atritados entre si, o que acontece?",
    options: {
      a: "Ambos permanecem neutros",
      b: "Um ganha elétrons e fica negativo, o outro perde e fica positivo",
      c: "Ambos ganham elétrons",
      d: "Ambos perdem prótons"
    },
    correctAnswer: 'b',
    explanation: "Na eletrização por atrito, elétrons são transferidos de um corpo para outro, deixando um positivo e outro negativo."
  },
  {
    id: 30,
    question: "Qual é a fórmula para calcular a quantidade de carga elétrica?",
    options: {
      a: "Q = V × I",
      b: "Q = N × e",
      c: "Q = F / d",
      d: "Q = P × t"
    },
    correctAnswer: 'b',
    explanation: "A fórmula para calcular a quantidade de carga elétrica é Q = N × e, onde N é o número de elétrons e e é a carga elementar."
  },
  {
    id: 31,
    question: "Um corpo A tem carga -5 C e um corpo B tem carga +1 C. Qual é a carga total do sistema?",
    options: {
      a: "-6 C",
      b: "-4 C",
      c: "+4 C",
      d: "0 C"
    },
    correctAnswer: 'b',
    explanation: "Carga total = -5 + 1 = -4 C. A carga total do sistema é a soma algébrica das cargas individuais."
  },
  {
    id: 32,
    question: "O que significa dizer que a carga elétrica é 'quantizada'?",
    options: {
      a: "A carga pode ter qualquer valor",
      b: "A carga é sempre um múltiplo inteiro da carga elementar",
      c: "A carga não pode ser medida",
      d: "A carga é sempre positiva"
    },
    correctAnswer: 'b',
    explanation: "A carga elétrica é quantizada, o que significa que ela é sempre um múltiplo inteiro da carga elementar (e = 1,6 × 10⁻¹⁹ C)."
  },
  {
    id: 33,
    question: "Qual é a diferença entre eletrostática e eletrodinâmica?",
    options: {
      a: "Eletrostática estuda cargas em movimento, eletrodinâmica estuda cargas em repouso",
      b: "Eletrostática estuda cargas em repouso, eletrodinâmica estuda cargas em movimento",
      c: "Não há diferença entre elas",
      d: "Eletrostática é mais importante que eletrodinâmica"
    },
    correctAnswer: 'b',
    explanation: "Eletrostática estuda cargas elétricas em repouso, enquanto eletrodinâmica estuda o movimento de cargas elétricas."
  },
  {
    id: 34,
    question: "Quando um corpo eletrizado é aterrado, o que acontece?",
    options: {
      a: "A carga aumenta",
      b: "A carga diminui até se neutralizar",
      c: "A carga muda de sinal",
      d: "Nada acontece"
    },
    correctAnswer: 'b',
    explanation: "Quando um corpo eletrizado é aterrado, os elétrons em excesso saem para a terra (se negativo) ou elétrons entram da terra (se positivo), neutralizando a carga."
  },
  {
    id: 35,
    question: "Qual é o valor da carga de um elétron?",
    options: {
      a: "+1,6 × 10⁻¹⁹ C",
      b: "-1,6 × 10⁻¹⁹ C",
      c: "0 C",
      d: "+3,2 × 10⁻¹⁹ C"
    },
    correctAnswer: 'b',
    explanation: "A carga de um elétron é -1,6 × 10⁻¹⁹ C (negativa)."
  },
  {
    id: 36,
    question: "Qual é a principal função da carga elementar na física?",
    options: {
      a: "Medir a velocidade das partículas",
      b: "Ser a unidade básica de carga elétrica",
      c: "Determinar a massa das partículas",
      d: "Calcular a energia cinética"
    },
    correctAnswer: 'b',
    explanation: "A carga elementar (e = 1,6 × 10⁻¹⁹ C) é a unidade básica de carga elétrica, sendo a carga de um elétron ou próton."
  }
];

export const contentSections = [
  {
    id: 1,
    title: "Aula 1: Energia",
    content: `
      <h3>O que é Energia?</h3>
      <p>Energia não possui um conceito definitivo, mas segundo a física, <strong>energia é a capacidade do corpo de realizar trabalho</strong>. É a transferência de energia que permite que as coisas aconteçam.</p>
      
      <h3>Tipos de Energia</h3>
      <ul>
        <li><strong>Energia Solar:</strong> Proveniente do sol</li>
        <li><strong>Energia Elétrica:</strong> Relacionada ao movimento de elétrons</li>
        <li><strong>Energia Mecânica:</strong> Relacionada ao movimento e posição</li>
        <li><strong>Energia Nuclear:</strong> Proveniente do núcleo atômico</li>
        <li><strong>Energia Química:</strong> Armazenada nas ligações químicas</li>
      </ul>
      
      <h3>Fontes de Energia</h3>
      <p><strong>Renovável:</strong> Fontes que se regeneram naturalmente (solar, eólica, geotérmica, biomassa)</p>
      <p><strong>Não Renovável:</strong> Fontes que se esgotam com o uso (petróleo, carvão, gás natural)</p>
    `
  },
  {
    id: 2,
    title: "Aula 2: Eletricidade e Carga Elétrica",
    content: `
      <h3>Eletricidade</h3>
      <p>A eletricidade se divide em dois ramos:</p>
      <ul>
        <li><strong>Eletrostática:</strong> Estuda cargas elétricas em repouso</li>
        <li><strong>Eletrodinâmica:</strong> Estuda o movimento de cargas elétricas</li>
      </ul>
      
      <h3>Estrutura do Átomo</h3>
      <p>Um átomo é composto por:</p>
      <ul>
        <li><strong>Núcleo:</strong> Centro do átomo</li>
        <li><strong>Prótons:</strong> Partículas com carga positiva (no núcleo)</li>
        <li><strong>Nêutrons:</strong> Partículas sem carga elétrica (no núcleo)</li>
        <li><strong>Eletrosfera:</strong> Região ao redor do núcleo</li>
        <li><strong>Elétrons:</strong> Partículas com carga negativa (na eletrosfera)</li>
      </ul>
      
      <h3>Propriedade Fundamental</h3>
      <p><strong>Prótons e elétrons possuem uma propriedade que os nêutrons não possuem: a carga elétrica.</strong></p>
      <ul>
        <li><strong>Próton:</strong> Carga positiva (+)</li>
        <li><strong>Elétron:</strong> Carga negativa (-)</li>
        <li><strong>Nêutron:</strong> Sem carga elétrica (neutro)</li>
      </ul>
    `
  },
  {
    id: 3,
    title: "Aula 3: Lei de Du Fay e Carga Elétrica",
    content: `
      <h3>Lei de Du Fay</h3>
      <p><strong>Cargas elétricas de mesmo sinal se repelem e cargas de sinais contrários se atraem.</strong></p>
      
      <h3>Carga Elétrica de um Corpo</h3>
      <p>Um corpo está eletrizado quando o número de prótons é diferente do número de elétrons.</p>
      
      <h4>Casos Possíveis:</h4>
      <ul>
        <li><strong>Corpo Neutro:</strong> Nº de prótons = Nº de elétrons</li>
        <li><strong>Corpo Eletrizado Positivamente:</strong> Nº de prótons > Nº de elétrons (perdeu elétrons)</li>
        <li><strong>Corpo Eletrizado Negativamente:</strong> Nº de prótons < Nº de elétrons (ganhou elétrons)</li>
      </ul>
      
      <p><strong>Observação importante:</strong> Um corpo pode ganhar ou perder elétrons, mas não perde prótons (que estão presos no núcleo).</p>
    `
  },
  {
    id: 4,
    title: "Aula 4: Eletrização por Atrito",
    content: `
      <h3>Eletrização por Atrito</h3>
      <p>Processo em que dois corpos de materiais diferentes se eletrizam ao serem atritados.</p>
      
      <h4>Passos:</h4>
      <ol>
        <li><strong>Passo 1:</strong> Precisamos de dois corpos de matérias diferentes, inicialmente neutros (ex: bastão de vidro e pedaço de pano)</li>
        <li><strong>Passo 2:</strong> Atrita-se os dois corpos por certo tempo. Durante o atrito, alguns elétrons passam de um corpo para outro.</li>
        <li><strong>Passo 3:</strong> Afasta-se os corpos. Um corpo ganhou elétrons e ficou eletrizado negativamente, enquanto o outro perdeu elétrons e ficou eletrizado positivamente.</li>
      </ol>
      
      <h3>Propriedade Importante</h3>
      <p>A quantidade de elétrons que um corpo ganha é igual à quantidade que o outro perde. Por isso, os dois corpos ficam com a mesma quantidade de carga elétrica, mas com sinais diferentes.</p>
    `
  },
  {
    id: 5,
    title: "Aula 5: Quantidade de Carga Elétrica",
    content: `
      <h3>Quantidade de Carga Elétrica (Q)</h3>
      <p>A quantidade de carga elétrica de um corpo é <strong>quantizada</strong>, ou seja, é múltipla de um número inteiro.</p>
      
      <h3>Fórmula</h3>
      <p><strong>Q = N × e</strong></p>
      <ul>
        <li><strong>Q:</strong> Carga elétrica (em Coulombs - C)</li>
        <li><strong>N:</strong> Número de elétrons que o corpo perdeu ou ganhou</li>
        <li><strong>e:</strong> Carga elementar = 1,6 × 10⁻¹⁹ C</li>
      </ul>
      
      <h3>Exemplo</h3>
      <p>Se um corpo ganha 2 × 10¹³ elétrons:</p>
      <p>Q = 2 × 10¹³ × 1,6 × 10⁻¹⁹ = 3,2 × 10⁻⁶ C (negativa)</p>
    `
  },
  {
    id: 6,
    title: "Aula 6: Eletrização por Contato",
    content: `
      <h3>Eletrização por Contato</h3>
      <p>Processo em que um corpo já eletrizado transfere carga para outro corpo neutro através do contato direto.</p>
      
      <h4>Passos:</h4>
      <ol>
        <li><strong>Passo 1:</strong> Precisamos de um corpo já eletrizado e outro neutro</li>
        <li><strong>Passo 2:</strong> Coloca-se os corpos em contato (direto ou indireto). Os elétrons começam a se movimentar em busca do equilíbrio eletrostático.</li>
        <li><strong>Passo 3:</strong> Ao final do processo, os dois corpos estão eletrizados com carga de mesmo sinal.</li>
      </ol>
      
      <h3>Propriedade Importante</h3>
      <p>Se os corpos tiverem as mesmas dimensões, ficarão com a mesma quantidade de carga.</p>
      
      <h3>Fórmula (para corpos de mesmas dimensões)</h3>
      <p><strong>Q = (Qa + Qb) / 2</strong></p>
      
      <p><strong>Observação:</strong> Apenas elétrons podem se movimentar de um corpo para outro.</p>
    `
  },
  {
    id: 7,
    title: "Aula 7: Eletrização por Indução",
    content: `
      <h3>Eletrização por Indução</h3>
      <p>Processo em que um corpo eletrizado (indutor) causa eletrização em outro corpo neutro (induzido) sem contato direto.</p>
      
      <h4>Passos:</h4>
      <ol>
        <li><strong>Passo 1:</strong> Aproxima-se o indutor do induzido sem permitir contato. O induzido fica polarizado, mas ainda neutro.</li>
        <li><strong>Passo 2:</strong> Faz-se o aterramento do induzido. Através do aterramento ocorre movimento de elétrons:
          <ul>
            <li>Se indutor é positivo: elétrons saem para o induzido</li>
            <li>Se indutor é negativo: elétrons descem do induzido</li>
          </ul>
        </li>
        <li><strong>Passo 3:</strong> Retira-se o aterramento. Os elétrons não podem mais chegar ou sair do induzido.</li>
        <li><strong>Passo 4:</strong> Afasta-se o indutor. As cargas se redistribuem pelo induzido.</li>
      </ol>
      
      <h3>Resultado Final</h3>
      <p>O induzido sempre fica com carga oposta à do indutor.</p>
    `
  }
];
