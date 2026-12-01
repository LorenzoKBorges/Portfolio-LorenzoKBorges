/*
 * Galáxia das favoritas: as 10 atividades preferidas, 2 de cada área (galaxia.html).
 * Cada área tem dois braços da galáxia, um de frente para o outro, com a cor dela.
 *
 *   AREAS      — as cinco áreas, na ordem dos braços (a área 1 fica nos braços 1 e 6, a 2 nos 2 e 7...)
 *   FAVORITAS  — as atividades, na ordem dos braços (01 a 10). Por enquanto estão vazias
 *                (titulo: null aparece como "em breve").
 *     area        — id de uma das AREAS
 *     titulo      — nome da atividade
 *     ano         — ano em que foi feita (ex.: '1° ano')
 *     midia       — lista de { tipo: 'embed', src, ratio? } (Canva, vídeo...; ratio padrão '16/9')
 *     texto       — lista de parágrafos
 *     links       — lista de { label, href }
 *     habilidades — lista de [código, descrição] (como em data/3ano.js)
 */
window.FAVORITAS_AREAS = [
  { id: 'linguagens', nome: 'Linguagens', cor: '#f39be6' },
  { id: 'matematica', nome: 'Matemática', cor: '#ffcf8f' },
  { id: 'humanas', nome: 'Humanas', cor: '#7fc2ff' },
  { id: 'natureza', nome: 'Natureza', cor: '#74e6d2' },
  { id: 'tecnico', nome: 'Técnico', cor: '#b98cff' },
];

window.FAVORITAS = [
  { area: 'linguagens', titulo: null, ano: null },
  {
    area: 'matematica',
    titulo: 'Projeto de monitoramento meteorológico',
    ano: '1° ano',
    texto: [
      'Acompanhados pelos professores de matemática, fizemos um projeto em que analisamos a temperatura e a umidade do ar durante três semanas. Meu grupo, chamado Luar Solstício, criou um site com pesquisas, gráficos e relatórios do processo.',
    ],
    links: [{ label: 'Ver o site do Luar Solstício', href: 'https://sites.google.com/estudante.sesisenai.org.br/luar-solsticio/in%C3%ADcio' }],
    habilidades: [
      ['C2', 'Utilizar conhecimentos geométricos e métricos para realizar a leitura e a representação da realidade e agir sobre ela.'],
      ['H9', 'Analisar e resolver situações-problema que envolvam relações métricas e trigonométricas em triângulos (como o Teorema de Pitágoras e as razões trigonométricas no triângulo retângulo) e figuras planas.'],
      ['H10', 'Calcular medidas de grandezas geométricas (como perímetro, área de figuras planas, volume ou capacidade) e interpretar seus resultados em contextos do cotidiano e do mundo do trabalho.'],
      ['C6', 'Utilizar estratégias, conceitos e procedimentos matemáticos para interpretar situações em diversos contextos, sejam atividades cotidianas, sejam fatos das Ciências da Natureza e Humanas, das questões socioeconômicas ou tecnológicas, divulgados por diferentes meios, de modo a contribuir para uma formação geral.'],
      ['H35', 'Aplicar conceitos associados à lógica matemática (proposições, conectivos lógicos, tabelas-verdade e raciocínio lógico-dedutivo) ou analisar argumentos e algoritmos, frequentemente articulados à lógica computacional e à resolução estruturada de problemas.'],
    ],
  },
  { area: 'humanas', titulo: null, ano: null },
  { area: 'natureza', titulo: null, ano: null },
  { area: 'tecnico', titulo: null, ano: null },
  { area: 'linguagens', titulo: null, ano: null },
  {
    area: 'matematica',
    titulo: 'Poliedros de Platão',
    ano: '2° ano',
    midia: [{ tipo: 'embed', src: 'https://www.canva.com/design/DAGye3QU7vY/IUJjS9xLIz-nUTwnDBSzrQ/view?embed' }],
    texto: [
      'Foi a minha atividade de matemática favorita do 2° ano. Nesse trabalho, eu e meu grupo montamos os poliedros com jujubas e palitos, entendendo de maneira prática as figuras tridimensionais.',
    ],
    links: [{ label: 'Ver no Canva', href: 'https://www.canva.com/design/DAGye3QU7vY/IUJjS9xLIz-nUTwnDBSzrQ/view' }],
    habilidades: [
      ['C3', 'Construir noções de variação de grandezas para a compreensão da realidade e a solução de problemas do cotidiano.'],
      ['H18', 'Identificar e representar relações entre grandezas por meio de funções e sequências trabalhadas no 2º ano, reconhecendo suas leis de formação, domínios, imagens e representações gráficas.'],
      ['H19', 'Analisar e interpretar gráficos, tabelas e leis de formação (crescimento, decrescimento, periodicidade, amplitude, variação percentual ou razão de progressão) em situações cotidianas, científicas ou tecnológicas.'],
      ['H20', 'Resolver situações-problema utilizando os modelos algébricos e funcionais do 2º ano, avaliando a adequação do modelo e interpretando os resultados no contexto do problema.'],
    ],
  },
  { area: 'humanas', titulo: null, ano: null },
  { area: 'natureza', titulo: null, ano: null },
  { area: 'tecnico', titulo: null, ano: null },
];
