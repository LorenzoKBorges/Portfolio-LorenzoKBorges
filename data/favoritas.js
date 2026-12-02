/*
 * Galáxia das favoritas: as 10 atividades preferidas, 2 de cada área (galaxia.html).
 * Cada área tem dois braços da galáxia, um de frente para o outro, com a cor dela.
 *
 *   AREAS      — as cinco áreas, na ordem dos braços (a área 1 fica nos braços 1 e 6, a 2 nos 2 e 7...)
 *   FAVORITAS  — as atividades, na ordem dos braços (01 a 10)
 *                (titulo: null aparece como "em breve").
 *     area        — id de uma das AREAS
 *     titulo      — nome da atividade
 *     ano         — ano em que foi feita (ex.: '1° ano')
 *     midia       — lista de { tipo: 'embed' | 'doc', src, ratio? } (Canva, vídeo, documento do
 *                   Google...; ratio padrão '16/9', ou '3/4' para documento)
 *                   ou { tipo: 'img', src, alt } (clicar abre a foto inteira)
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
  {
    area: 'linguagens',
    titulo: 'A Ética e Desconstrução',
    ano: '3° ano',
    midia: [{ tipo: 'embed', src: 'https://www.youtube.com/embed/aIVkBBRHdQI' }],
    texto: [
      'A atividade consistiu na produção de um vídeo sobre ética e desconstrução a partir da obra A Paixão segundo G.H., de Clarice Lispector. A proposta envolveu analisar como a experiência da personagem rompe com padrões morais tradicionais, trazendo uma reflexão sobre limites éticos e liberdade individual.',
      'O trabalho permitiu compreender como a literatura pode provocar questionamentos profundos, indo além da interpretação comum e explorando aspectos filosóficos presentes na narrativa.',
    ],
    links: [{ label: 'Ver no YouTube', href: 'https://www.youtube.com/watch?v=aIVkBBRHdQI' }],
    habilidades: [
      ['H22', 'Produzir textos técnicos de acordo com uma estrutura estabelecida.'],
      ['H4', 'Reconhecer a pluralidade de manifestações artísticas e culturais como forma de integração entre pessoas e entre diferentes grupos sociais e étnicos.'],
    ],
  },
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
  {
    area: 'humanas',
    titulo: 'Johannes Kepler',
    ano: '2° ano',
    midia: [{ tipo: 'embed', src: 'https://www.canva.com/design/DAHcgm41Yvk/uuOkkInMjfBTzwWLTOUolQ/view?embed' }],
    texto: [
      'Após uma aula sobre a Revolução Científica, escolhemos um cientista do período e pesquisamos sobre ele e seu impacto na ciência, com suas teorias e as leis das órbitas planetárias. A apresentação foi feita no Canva.',
    ],
    links: [{ label: 'Ver no Canva', href: 'https://www.canva.com/design/DAHcgm41Yvk/uuOkkInMjfBTzwWLTOUolQ/view' }],
  },
  {
    area: 'natureza',
    titulo: 'Relatório do termômetro',
    ano: '2° ano',
    midia: [{ tipo: 'doc', src: 'https://docs.google.com/document/d/1QgZ67zEBYUjVY2VdnO_H6030alLbeOd43ApQf1O5aeo/preview?tab=t.0' }],
    texto: [
      'Em trio, tivemos a missão de criar um termômetro. Tivemos a ideia de usar o princípio da dilatação térmica: quando um corpo esquenta, ele se expande. Depois da montagem, testamos e deu certo: quando o álcool que estava dentro da garrafa esquentava, o ar junto com ele também dilatava, fazendo o líquido subir pelo canudo.',
    ],
    links: [{ label: 'Ver o relatório', href: 'https://docs.google.com/document/d/1QgZ67zEBYUjVY2VdnO_H6030alLbeOd43ApQf1O5aeo/preview?tab=t.0' }],
    habilidades: [
      ['C5', 'Entender métodos e procedimentos próprios das ciências naturais e aplicá-los em diferentes contextos (especialmente o estudo da matéria, suas propriedades e transformações químicas).'],
      ['H24', 'Utilizar códigos e nomenclatura da Química para caracterizar materiais, substâncias ou transformações químicas (fórmulas moleculares, equações químicas, símbolos e normas da IUPAC).'],
      ['H25', 'Caracterizar materiais ou substâncias, identificando etapas, rendimentos ou implicações biológicas, sociais, econômicas ou ambientais de sua obtenção ou produção (processos industriais, matérias-primas, pureza, rendimento de reações e impactos ambientais).'],
      ['H26', 'Avaliar implicações sociais, ambientais e/ou econômicas na produção ou no consumo de recursos energéticos ou minerais, identificando transformações químicas ou de energia envolvidas nesses processos (combustíveis, termoquímica, mineração, fontes de energia).'],
      ['H27', 'Avaliar propostas de intervenção no meio ambiente aplicando conhecimentos químicos, observando riscos ou benefícios (tratamento de água e esgoto, controle de poluentes, reciclagem, descarte de resíduos e química verde).'],
      ['H28', 'Associar características ou propriedades das substâncias (como solubilidade, polaridade, forças intermoleculares, acidez/basicidade ou condutividade) aos seus usos no cotidiano, na indústria ou nos sistemas biológicos.'],
    ],
  },
  {
    area: 'tecnico',
    titulo: 'SA: maquete dos componentes',
    ano: '2° ano',
    midia: [{ tipo: 'img', src: 'imagens/maquete-componentes.jpg', alt: 'Montando a maquete com uma placa-mãe de verdade sobre a mesa' }],
    texto: [
      'A SA, ou Situação de Aprendizagem, é um método usado em Fundamentos de TI em que temos que fazer um projeto ou trabalho. No 1° trimestre de 2025, a SA foi montar uma maquete de algum hardware presente na placa-mãe.',
      'Gosto de aprender sobre os componentes e, como no 2° trimestre eu fui para a turma B, acabei fazendo duas maquetes: uma com o grupo da A, sobre as entradas da placa-mãe, e outra com amigos que eu já conhecia da B, sobre a ponte norte.',
    ],
    habilidades: [
      ['H3', 'Arquitetura e Hardware. Identificar componentes físicos de computadores (processadores, memórias, armazenamento, periféricos), suas funções e especificações técnicas.'],
      ['H16', 'Sistemas Operacionais. Instalar, configurar e gerenciar sistemas operacionais (Windows e Linux), além de administrar sistemas de arquivos, usuários e permissões.'],
      ['H19', 'Redes de Computadores. Compreender topologias, modelos de referência (OSI e TCP/IP), endereçamento IP e configuração básica de dispositivos e serviços de rede.'],
    ],
  },
  {
    area: 'linguagens',
    titulo: 'Primavera nos Dentes',
    ano: '3° ano',
    midia: [{ tipo: 'embed', src: 'https://lorenzokborges.github.io/literaturaweb-atv-linguagens/' }],
    texto: [
      'A atividade consistiu na criação de um jogo interativo sobre o álbum Primavera nos Dentes, da banda Secos e Molhados, uma das leituras obrigatórias da UFSC. O jogo explorou o processo de construção e interpretação da obra, unindo literatura, música e tecnologia de forma criativa.',
    ],
    links: [{ label: 'Jogar em tela cheia', href: 'https://lorenzokborges.github.io/literaturaweb-atv-linguagens/' }],
    habilidades: [
      ['C3', 'Articular aspectos das identidades em textos e manifestações artísticas e culturais, considerando as práticas sociais e as linguagens utilizadas.'],
      ['H15', 'Produzir trabalhos individuais e coletivos, explorando materiais e técnicas ligados ao universo das composições artísticas e de práticas corporais.'],
      ['H16', 'Relacionar práticas corporais e artísticas à própria vida, ao convívio social e à formação de identidades.'],
    ],
  },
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
  {
    area: 'humanas',
    titulo: 'Júri da Era Vargas',
    ano: '3° ano',
    midia: [{ tipo: 'img', src: 'imagens/juri-era-vargas.jpg', alt: 'Júri simulado no auditório, com o retrato de Getúlio Vargas no telão' }],
    texto: [
      'A atividade consistiu em um júri simulado sobre a Era Vargas, abordando aspectos como economia, populismo, censura e perseguição política. Atuando como promotor, defendi Vargas por meio de argumentos históricos e participei de um debate sobre as contradições de seu governo. A experiência contribuiu para o desenvolvimento da argumentação e do pensamento crítico.',
    ],
    habilidades: [
      ['H30', 'Analisar as lutas sociais e conquistas obtidas no que se refere às mudanças nas legislações ou nas políticas públicas.'],
      ['H27', 'Analisar hipóteses e questões ambientais, sociais, econômicas, políticas e culturais, a partir de leituras e debates.'],
      ['H26', 'Comparar pontos de vista e ações sobre práticas do indivíduo ou grupo social em diferentes contextos.'],
    ],
  },
  {
    area: 'natureza',
    titulo: 'Óleos essenciais',
    ano: '3° ano',
    midia: [{ tipo: 'embed', src: 'https://www.canva.com/design/DAHWlClKlWc/ZLldwGaQmNxGkv3R3gvPOg/view?embed', ratio: '16/25' }],
    texto: [
      'A atividade prática envolveu a extração de óleo essencial do manjericão e o estudo dos processos utilizados. Durante o desenvolvimento, produzimos vídeos para registrar as etapas e, ao final, organizamos os conhecimentos adquiridos em um e-book. O trabalho permitiu explorar, na prática, conceitos relacionados à química e à extração de substâncias naturais.',
    ],
    links: [{ label: 'Ver e-book no Canva', href: 'https://www.canva.com/design/DAHWlClKlWc/ZLldwGaQmNxGkv3R3gvPOg/view' }],
    habilidades: [
      ['C5', 'Determinar as características das tecnologias associadas às Ciências da Natureza aplicadas em diferentes serviços ou contextos produtivos: indústria, manufatura, agricultura, agroindústria, extrativismo.'],
      ['H12', 'Relacionar informações para construir modelos em Ciência e Tecnologia.'],
      ['H24', 'Descrever propriedades físicas, químicas e/ou biológicas dos materiais, relacionando-as às suas finalidades.'],
      ['H25', 'Identificar matérias-primas e etapas de transformação, descrevendo processos físicos, químicos e/ou biológicos.'],
    ],
  },
  {
    area: 'tecnico',
    titulo: 'Hackathon Tech SC · NSC',
    ano: '3° ano',
    midia: [{ tipo: 'embed', src: 'https://www.canva.com/design/DAHaJSZi0_M/3G_fZEtHD3Q8ICoJ1kW25g/view?embed' }],
    texto: [
      'A atividade consistiu na participação em um hackathon interdisciplinar, a partir de um desafio proposto pela Tech SC, da NSC. O projeto integrou conhecimentos de Implementação, Manutenção e Testes de Sistemas na elaboração de uma solução para aproximar a empresa do público jovem. A experiência estimulou a criatividade, a colaboração e a aplicação prática dos conhecimentos técnicos.',
    ],
    links: [{ label: 'Ver no Canva', href: 'https://www.canva.com/design/DAHaJSZi0_M/3G_fZEtHD3Q8ICoJ1kW25g/view' }],
  },
];
