/*
 * Extracurriculares: cada uma é uma constelação vista pelo telescópio (seção "Extracurriculares").
 *   id           — identificador
 *   nome         — nome da atividade
 *   constelacao  — o desenho das estrelas (cerebro, livro, engrenagem, pulpito, orion, codigo, rei, notas)
 *   ceu          — nome da constelação, escrito embaixo da projeção
 *   texto        — os parágrafos: o 1° fica à esquerda da projeção e os outros à direita, com a foto
 *                  (se não couber, a letra diminui, a foto encolhe e, se preciso, mais parágrafos
 *                  vão para a esquerda). No celular vão todos juntos,
 *                  cortados, com "Ler tudo"
 *   foto         — caminho da foto (null: aparece o espaço reservado). Pode ser deitada ou em pé:
 *                  o quadro se ajusta sozinho
 */
window.EXTRAS = [
  {
    id: 'iniciacao',
    nome: 'Iniciação científica',
    area: 'Humanas',
    constelacao: 'cerebro',
    ceu: 'Constelação do Cérebro',
    texto: [
      'A iniciação científica começou como uma chama pequena: sempre tive vontade de pesquisar e fazer algo do tipo, então entrei para a Iniciação Científica de Humanas e, de lá para cá, é uma das coisas de que mais gosto. No ano passado, fiz um artigo sobre Neide Mariarrosa, cantora da Ilha de Santa Catarina, e este ano fiz um sobre a identidade cultural e a preservação da memória coletiva de Franklin Cascaes.',
      'Foi um dos ramos que mais me conectaram com a leitura científica: desenvolveu em mim metodologias, além de me possibilitar fazer entrevistas e desenvolver a escrita de artigos.',
    ],
    foto: 'imagens/extras/iniciacao-cientifica.jpg',
  },
  {
    id: 'redacao',
    nome: 'Redação',
    constelacao: 'livro',
    ceu: 'Constelação do Livro',
    texto: [
      'Minha relação com a escrita começou a realmente ser definida em 2024, por meio das aulas de redação no contraturno escolar. Inicialmente, o foco estava principalmente na preparação para o ENEM, desenvolvendo minha capacidade de argumentação, organização de ideias e construção textual. Entretanto, com o tempo, percebi que a escrita poderia ir muito além dos modelos dissertativos.',
      'Passei a explorar também a produção de contos e crônicas, escrevendo ocasionalmente quando surge alguma ideia ou inspiração. É uma atividade que encaro de maneira mais espontânea, sem a mesma cobrança que existe nos estudos, mas que me permite experimentar com palavras, personagens e diferentes formas de narrar.',
      'Meu principal projeto nessa área é um livro que comecei a escrever no ano passado. Embora não seja algo que desenvolva com uma rotina rígida, já tenho boa parte da história estruturada em minha cabeça e pretendo concluir e lançar a obra quando completar 18 anos, em 2028.',
      'A escrita me proporciona uma liberdade diferente das outras atividades que pratico. É um espaço em que posso explorar a criatividade, desenvolver minhas próprias ideias e transformar pensamentos em histórias. Mais do que um compromisso, é um projeto pessoal que quero amadurecer no meu próprio ritmo.',
    ],
    foto: null, // por enquanto sem foto
  },
  {
    id: 'robotica',
    nome: 'Robótica',
    constelacao: 'engrenagem',
    ceu: 'Constelação da Engrenagem',
    texto: [
      'Desde pequeno, sempre estive ligado a querer resolver problemas, criar ou inovar, e a robótica trouxe muito bem o que eu queria. Já no fundamental eu fazia robótica: praticava no contraturno e, em casa, construía protótipos de diversas coisas que iria criar um dia. A foto que você está vendo é do torneio da FLL Masterpiece, quando eu tinha 12 anos; minha equipe se chamava Cibernões.',
      'Mesmo conseguindo ser o construtor, a pessoa que mexe com a parte física, minha melhor habilidade no trabalho em grupo sempre foi, e ainda é, ser o idealizador: aquela pessoa que encontra a solução e lidera o melhor caminho para que, no final, a equipe alcance o resultado desejado.',
    ],
    foto: 'imagens/extras/robotica.jpg',
  },
  {
    id: 'oratoria',
    nome: 'Oratória',
    constelacao: 'pulpito',
    ceu: 'Constelação do Púlpito',
    texto: [
      'A comunicação sempre foi uma habilidade muito presente na minha vida. Desde pequeno, meus pais incentivaram e trabalharam minha capacidade de me expressar, argumentar e transmitir ideias. Ao longo dos anos, também recebi diversos elogios pela minha persuasão e facilidade em defender meus pontos de vista, características que acabaram despertando meu interesse pela oratória e pelos debates.',
      'No Ensino Médio, passei a participar ativamente de discussões e debates, encontrando neles um espaço para colocar minhas habilidades à prova. Até hoje, permaneço invicto nos debates dos quais participei nesse período, uma marca da qual me orgulho, mas que considero resultado principalmente da preparação, da capacidade de construir argumentos e de compreender diferentes perspectivas.',
      'Essa trajetória também se refletiu na escolha da maioria dos meus colegas para representar a turma como orador na formatura. Para mim, a comunicação vai muito além de falar bem: trata-se de saber ouvir, interpretar, construir argumentos e encontrar a melhor maneira de transmitir uma ideia.',
    ],
    foto: 'imagens/extras/oratoria.jpg',
  },
  {
    id: 'astronomia',
    nome: 'Astronomia',
    constelacao: 'orion',
    ceu: 'Constelação de Órion',
    texto: [
      'A astronomia sempre foi uma das minhas maiores fontes de curiosidade e reflexão. Há mais de cinco anos estudo e me dedico à área, participando ativamente da OBA (Olimpíada Brasileira de Astronomia e Astronáutica) e da MOBFOG (Mostra Brasileira de Foguetes), além de aprofundar meus conhecimentos por meio do clube de astronomia do qual faço parte.',
      'Ao longo dessa trajetória, acompanhei minha própria evolução, conquistando medalhas de bronze e prata até alcançar, no ano passado, um resultado que me marcou especialmente: gabaritei a olimpíada e conquistei a medalha de ouro.',
      'Mais do que as conquistas acadêmicas, a astronomia é um dos assuntos que mais despertam minha admiração. É um campo sobre o qual consigo passar horas estudando, refletindo e conversando sem perder o interesse. Quanto mais aprendo sobre o universo, mais percebo a dimensão daquilo que ainda desconhecemos — e é justamente isso que mantém minha curiosidade acesa.',
    ],
    foto: 'imagens/certificados/oba-2025.webp', // o mesmo certificado da seção Certificados
  },
  {
    id: 'programacao',
    nome: 'Programação',
    constelacao: 'codigo',
    ceu: 'Constelação do Código',
    texto: [
      'A programação sempre esteve ligada à minha vontade de criar, experimentar e transformar ideias em soluções. Desde pequeno desenvolvo projetos por conta própria, explorando diferentes possibilidades e buscando aprender novas ferramentas conforme os desafios aparecem. Com apenas 13 anos, por exemplo, já estava apresentando um aplicativo desenvolvido por mim na CDL, uma experiência que marcou o início de uma relação ainda mais prática com a tecnologia.',
      'Ao longo dos anos, busquei ampliar meus conhecimentos por meio de cursos de desenvolvimento de jogos, aplicativos e Python, além da formação em Análise de Sistemas, na qual tive contato com tecnologias como JavaScript, SQL, Node.js e Prisma. Gosto especialmente de trabalhar com animações e experiências interativas, mas também procuro desenvolver soluções completas, explorando diferentes áreas do desenvolvimento e até buscando transformar meus projetos em produtos que possam ser comercializados.',
      'Também participo de hackathons e competições de tecnologia, experiências que me desafiam a pensar rápido, trabalhar em equipe e encontrar soluções para problemas reais. Entre essas experiências, conquistei uma medalha no Creative and Tech Challenge de 2026 e avancei até a segunda fase da Olimpíada Brasileira de Informática (OBI).',
      'Para mim, programar vai muito além de escrever código. É ter uma ideia, encontrar os meios para tirá-la do papel e enfrentar os problemas que surgem no caminho. Gosto da possibilidade de começar com uma página em branco e terminar com algo que antes só existia na minha cabeça.',
    ],
    foto: 'imagens/extras/programacao.jpg',
  },
  {
    id: 'xadrez',
    nome: 'Xadrez',
    constelacao: 'rei',
    ceu: 'Constelação do Rei',
    texto: [
      'O xadrez sempre foi meu solo, o hobby que passou por todas as minhas fases. Diria com convicção que ele é o responsável por me fazer amadurecer comigo mesmo, focar nos objetivos e saber que o jogo depende de mim: não posso culpar ninguém além das minhas próprias escolhas. O meu lado pragmático aflora no jogo, e a estratégia com planos de longo prazo se reflete nas escolhas que faço e no meu modo de agir fora do tabuleiro.',
      'Participo de torneios escolares, municipais, nacionais e internacionais. Por incrível que pareça, meu estilo de jogo é divergente de mim: sempre treino e foco na defesa e, por mais que me dê vontade de ir para um tudo ou nada, mantenho a disciplina de buscar a vitória com constância e com o objetivo direcionado aos momentos certos de contra-atacar.',
    ],
    foto: 'imagens/extras/xadrez.jpg',
  },
  {
    id: 'piano',
    nome: 'Piano',
    constelacao: 'notas',
    ceu: 'Constelação das Notas',
    texto: [
      'O piano entrou na minha vida através da minha mãe, professora de música, que me ensinou os primeiros passos nesse universo. Desde então, tornou-se meu hobby mais tranquilo e uma das minhas formas favoritas de encontrar equilíbrio em meio à rotina.',
      'Diferentemente de atividades como o xadrez, a robótica e a programação, nas quais estou constantemente buscando soluções e planejando os próximos passos, o piano me proporciona uma espécie de silêncio interno. Mesmo exigindo concentração, leitura de partituras e coordenação, é uma das poucas atividades em que consigo me desligar das preocupações externas e simplesmente me deixar conduzir pela música.',
      'Além do aspecto artístico, reconheço no piano um importante exercício cognitivo. A leitura musical, a memória, a coordenação motora e a atenção simultânea estimulam diferentes capacidades que também contribuem para minha concentração em outras atividades.',
      'Mais do que aprender músicas ou desenvolver técnica, encontrei no piano uma forma de desacelerar, organizar meus pensamentos e reservar alguns minutos de tranquilidade para mim.',
    ],
    foto: 'imagens/extras/piano.jpg',
  },
];
