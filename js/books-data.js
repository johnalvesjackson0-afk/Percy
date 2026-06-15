// Percy Jackson & os Olimpianos - Banco de Dados de Livros e Glossário

const BOOKS_DATABASE = [
    {
        id: "ladrao-raios",
        title: "O Ladrão de Raios",
        originalTitle: "The Lightning Thief",
        volume: 1,
        author: "Rick Riordan",
        releaseYear: 2005,
        rating: "4.7/5",
        coverClass: "cover-ladrão-raios",
        accentColor: "#4da6ff",
        description: "Percy Jackson é um garoto de 12 anos que descobre ser um semideus, filho de Poseidon. Quando o Raio Mestre de Zeus é roubado, Percy é o principal suspeito e precisa cruzar os EUA para provar sua inocência e evitar uma guerra apocalíptica entre os deuses.",
        chapters: [
            {
                number: 1,
                title: "1. Sem querer, eu pulverizo a minha professora de iniciação à álgebra",
                content: `
                    <p class="first-paragraph">Olha, eu não queria ser um meio-sangue.</p>
                    <p>Se você está lendo isto porque acha que pode ser um, meu conselho é o seguinte: feche este livro agora mesmo. Acredite em qualquer mentira que seu pai ou sua mãe lhe contou sobre seu nascimento, e tente levar uma vida normal.</p>
                    <p>Ser um meio-sangue é perigoso. É assustador. Na maioria das vezes, acaba com a gente de um jeito doloroso e horroroso.</p>
                    <p>Se você é uma criança normal, que está lendo isto achando que é ficção, ótimo. Continue lendo. Eu o invejo por ser capaz de acreditar que nada disso aconteceu.</p>
                    <p>Mas se você se reconhecer nestas páginas — se sentir alguma coisa se agitando lá dentro —, pare de ler imediatamente. Você pode ser um de nós. E, uma vez que saiba disso, é apenas uma questão de tempo para que <em>eles</em> sintam isso também, e venham atrás de você.</p>
                    <p>Meu nome é Percy Jackson.</p>
                    <p>Tenho doze anos de idade. Até alguns meses atrás, era aluno interno na Academia Yancy, uma escola particular para crianças com dificuldades de comportamento em Upstate, Nova York. Eu sou um meio-sangue? Acho que sim.</p>
                    <p>Tudo começou de verdade em uma viagem de estudos que fizemos em maio. Nós fomos para Manhattan — vinte e oito crianças lelé da cuca e dois professores em um ônibus escolar amarelo, indo para o Museu Metropolitan de Arte, para ver antiguidades gregas e romanas.</p>
                    <p>O Sr. Brunner, nosso professor de latim, liderava a excursão. Ele usava uma cadeira de rodas motorizada, tinha cabelos ralos, barba desgrenhada e um casaco de tweed que cheirava a café. Você pensaria que ele não era legal, mas ele contava histórias, fazia piadas e nos deixava jogar em sala. Ele também tinha esta armadura romana de verdade, então era o único professor de Yancy de quem eu não tinha raiva.</p>
                    <p>A outra professora era a Sra. Dodds, uma pequena professora de álgebra que parecia uma gárgula de jaqueta de couro preta. Ela havia chegado no meio do semestre e, desde o primeiro dia, me odiou.</p>
                    <p>Durante todo o caminho de ônibus, aturei Nancy Bobofit, uma garota sardenta e ladra de lojas, jogando pedaços de sanduíche de manteiga de amendoim e geleia no meu melhor amigo, Grover Underwood. Grover era um alvo fácil. Ele era magricela, chorava quando ficava estressado, e tinha uma doença muscular nas pernas que o fazia andar de um jeito engraçado, mas não se deixe enganar — quando havia comida por perto, ele corria mais rápido do que qualquer um.</p>
                    <p>No museu, o Sr. Brunner nos reuniu ao redor de uma coluna de pedra de quatro metros de altura com uma grande esfinge no topo, e começou a nos falar sobre estelas funerárias e como os gregos antigos esculpiam cenas de seus mortos.</p>
                    <p>Nancy Bobofit ficou sussurrando gracinhas e, finalmente, eu me virei e disse: "Cale a boca!"</p>
                    <p>O Sr. Brunner parou de falar. "Sr. Jackson", disse ele. "Gostaria de comentar algo?"</p>
                    <p>Meu rosto ardeu. "Não, senhor."</p>
                    <p>O Sr. Brunner apontou para uma gravura na coluna. "Pode nos dizer o que esta imagem representa?"</p>
                    <p>Olhei para a gravura e senti um vislumbre de alívio. "Esse é Cronos devorando seus filhos, senhor."</p>
                    <p>"Sim", disse o Sr. Brunner, parecendo insatisfeito. "E por que ele fez isso?"</p>
                    <p>"Bem...", pensei um pouco. "Cronos era o rei dos Titãs. Ele não confiava em seus filhos, os deuses, porque havia uma profecia de que um deles o destronaria. Então, toda vez que sua esposa, Reia, dava à luz, ele os engolia inteiros. Mas Reia escondeu o caçula, Zeus, e deu a Cronos uma pedra embrulhada em fraldas no lugar. Mais tarde, quando Zeus cresceu, ele enganou o pai para que vomitasse seus irmãos e irmãs..."</p>
                    <p>"Eca!", exclamou Nancy.</p>
                    <p>"...e então houve uma grande guerra", continuei, "e os deuses venceram."</p>
                    <p>O Sr. Brunner assentiu. "Excelente, Sr. Jackson. E o que isso nos ensina na vida real?"</p>
                    <p>Eu não sabia. Fiquei em silêncio, e ele suspirou, dizendo que o latim e a mitologia não eram apenas curiosidades acadêmicas, mas questões de vida ou morte.</p>
                    <p>Mais tarde, na hora do almoço, nos sentamos nos degraus do museu. Nancy Bobofit se aproximou de Grover e jogou seu almoço no colo dele. Eu não consegui me conter. Não me lembro de ter tocado nela, mas de repente a água do chafariz à nossa frente subiu e puxou Nancy para dentro, deixando-a encharcada.</p>
                    <p>Ela começou a gritar: "Percy me empurrou!"</p>
                    <p>A Sra. Dodds apareceu instantaneamente. "Venha comigo, Jackson", disse ela com uma voz fria. Grover tentou assumir a culpa, dizendo que ele tinha feito aquilo, mas a Sra. Dodds o mandou calar a boca com um olhar terrível.</p>
                    <p>Eu a segui para dentro do museu. Ela andava tão rápido que eu mal conseguia acompanhá-la. Fomos para a galeria grega e romana, que estava completamente vazia e escura.</p>
                    <p>Ela parou diante de um friso dos deuses. Seus olhos começaram a brilhar com uma luz avermelhada e estranha. Seus dedos se esticaram, transformando-se em garras afiadas. Suas roupas rasgaram e revelaram asas de couro de morcego.</p>
                    <p>"Você nos causou muitos problemas, Percy Jackson", rosnou ela. Suas presas estavam expostas. Ela não era humana. Ela era uma Fúria do Submundo.</p>
                    <p>"Confesse!", exigiu ela. "Onde está?"</p>
                    <p>Eu não tinha ideia do que ela estava falando. De repente, o Sr. Brunner entrou na sala em sua cadeira de rodas. Ele jogou um objeto no ar — uma caneta esferográfica simples.</p>
                    <p>"Percy, pegue!", gritou ele.</p>
                    <p>Peguei a caneta no ar e, no instante em que ela tocou minha mão, cresceu e se transformou em uma espada de bronze reluzente. Era Anaklusmos. Contracorrente.</p>
                    <p>A Sra. Dodds saltou sobre mim com as garras estendidas. Instintivamente, fiz um corte lateral. A lâmina de bronze cortou o peito dela. Ela soltou um grito medonho de dor e se desintegrou em pó dourado, desaparecendo em um sopro de vento, deixando apenas o cheiro de enxofre no ar.</p>
                    <p>Olhei para a minha mão. Eu estava segurando apenas uma caneta esferográfica comum novamente.</p>
                    <p>Fui para fora. Nancy Bobofit ainda estava encharcada. Grover estava sentado perto do chafariz. Perguntei a ele onde estava a Sra. Dodds.</p>
                    <p>Ele piscou. "Quem?"</p>
                    <p>"A Sra. Dodds! A professora de álgebra!", insisti.</p>
                    <p>Nancy riu. "Jackson, não temos nenhuma Sra. Dodds. Está tentando pregar uma peça em quem?"</p>
                    <p>Perguntei ao Sr. Brunner sobre ela, e ele ergueu os olhos do seu livro de latim. "Percy, não há nenhuma Sra. Dodds em nossa escola. Receio que você esteja sofrendo de alucinações."</p>
                    <p>Mas eu sabia a verdade. Algo terrível estava acontecendo, e o mundo que eu conhecia estava prestes a ruir.</p>
                `
            },
            {
                number: 2,
                title: "2. Minha mãe me ensina sobre touros",
                content: `
                    <h2>Capítulo 2: Minha mãe me ensina sobre touros</h2>
                    <p>Percy termina o ano letivo na Academia Yancy sob forte tensão. Ele sabe que Grover e o Sr. Brunner estão escondendo algo dele. Na viagem de volta para casa, ele e Grover pegam um ônibus onde Percy vê três velhas senhoras tricotando uma meia de tamanho gigante sob uma cabine de telefone na estrada. Grover fica aterrorizado e revela que elas são as Três Parcas, e que cortar o fio significa que alguém vai morrer.</p>
                    <p>Ao chegar em Nova York, Percy reencontra sua amada mãe, Sally Jackson, e seu padrasto terrível, Gabe Ugliano. Para escapar de Gabe, Sally e Percy viajam para uma praia em Montauk. Lá, durante uma tempestade terrível no meio da noite, Grover bate na porta da cabana deles. Ele não está usando calças — e Percy descobre que seu melhor amigo tem pernas peludas e cascos fendidos: Grover é um Sátiro.</p>
                    <p>Grover avisa que algo terrível está atrás de Percy. Eles fogem no carro de Sally sob uma chuva torrencial. Um relâmpago atinge o carro, fazendo-os capotar na estrada. Na escuridão da tempestade, uma silhueta gigantesca e musculosa surge: o Minotauro, o homem-touro.</p>
                    <p>O Minotauro ataca a mãe de Percy, dissolvendo-a em uma luz dourada diante de seus olhos. Consumido pela fúria e pela dor, Percy ataca o monstro. Ele consegue arrancar um dos chifres da criatura e o usa para golpear e destruir o monstro, desintegrando-o. Exausto e ferido, Percy arrasta Grover inconsciente até o topo de uma colina, onde avista um acampamento iluminado no vale, antes de desmaiar.</p>
                `
            }
        ]
    },
    {
        id: "mar-monstros",
        title: "O Mar de Monstros",
        originalTitle: "The Sea of Monsters",
        volume: 2,
        author: "Rick Riordan",
        releaseYear: 2006,
        rating: "4.6/5",
        coverClass: "cover-mar-monstros",
        accentColor: "#1dd1a1",
        description: "O Acampamento Meio-Sangue está em perigo mortal! A árvore de Thalia foi envenenada e as fronteiras mágicas estão falhando. Percy e seus amigos precisam navegar pelo perigoso Mar de Monstros (o Triângulo das Bermudas) para recuperar o Velocino de Ouro e salvar o acampamento.",
        chapters: [
            {
                number: 1,
                title: "1. Minha vida de estudante vai pelos ares",
                content: `
                    <p class="first-paragraph">Meu ano escolar tinha sido surpreendentemente calmo.</p>
                    <p>Até o último dia, pelo menos. Eu estava estudando em uma escola progressista no Brooklyn chamada Meriwether, e por quase nove meses eu não tinha sido expulso, não tinha destruído nenhuma propriedade escolar e ninguém tinha tentado me matar.</p>
                    <p>Mas na última semana, comecei a ter pesadelos terríveis com meu amigo Grover. No sonho, Grover estava fugindo de algo grande e assustador em uma ilha tropical, escondendo-se em uma loja de noivas sob uma névoa espessa.</p>
                    <p>No último dia de aula, durante a aula de educação física, as coisas deram muito errado. Jogamos queimada contra um grupo de alunos novos gigantescos e estranhos que se revelaram Gigantes Lestrigões — monstros devoradores de homens vindos do norte.</p>
                    <p>Eles começaram a arremessar bolas de metal flamejantes contra nós. O ginásio virou um inferno de chamas. Felizmente, meu novo amigo de escola, Tyson — um garoto órfão sem-teto gigante e extremamente forte que eu protegia dos valentões —, me ajudou. Ele conseguia rebater as bolas de fogo com as próprias mãos sem se queimar.</p>
                    <p>Annabeth apareceu de surpresa atravessando a parede com sua faca de bronze celestial e nos salvou, matando o último gigante. Ela revelou que o Acampamento Meio-Sangue corria perigo. Tivemos que fugir imediatamente usando o Táxi das Irmãs Cinzentas, três velhas senhoras que compartilhavam um único dente e um único olho.</p>
                    <p>Durante a viagem caótica de táxi, as Irmãs revelaram algumas coordenadas geográficas misteriosas que seriam a chave para o enigma da nossa missão. Ao chegarmos na Colina Meio-Sangue, deparamo-nos com uma cena de guerra: os semideuses do acampamento lutavam contra Touros de Bronze de Colchis que cuspiam fogo, enquanto a barreira protetora do acampamento falhava porque a Árvore de Thalia estava morrendo envenenada por um traidor.</p>
                `
            }
        ]
    },
    {
        id: "maldicao-tita",
        title: "A Maldição do Titã",
        originalTitle: "The Titan's Curse",
        volume: 3,
        author: "Rick Riordan",
        releaseYear: 2007,
        rating: "4.8/5",
        coverClass: "cover-maldicao-tita",
        accentColor: "#f5cd79",
        description: "A deusa Ártemis desapareceu e acredita-se que ela tenha sido sequestrada. Annabeth também sumiu durante uma batalha. Percy e seus amigos devem se juntar às Caçadoras de Ártemis em uma busca perigosa para resgatar a deusa e Annabeth antes do solstício de inverno.",
        chapters: [
            {
                number: 1,
                title: "1. Meu resgate dá muito errado",
                content: `
                    <p class="first-paragraph">Na sexta-feira antes do Natal, minha mãe me preparou uma mochila de viagem.</p>
                    <p>Ela colocou algumas mudas de roupa e várias espadas extras de bronze (brincadeira, a espada cabe no meu bolso), e me levou até uma escola militar chamada Westover Hall, em Maine. Annabeth e Thalia — a filha de Zeus que havia retornado à vida graças ao Velocino de Ouro no verão passado — foram comigo.</p>
                    <p>Grover havia nos mandado uma mensagem de socorro. Ele havia encontrado dois meio-sangues poderosos na escola: os irmãos Bianca e Nico di Angelo, que não sabiam de sua ascendência divina.</p>
                    <p>O problema é que o vice-diretor da escola, o Dr. Espinho, era na verdade uma Mantícora — um monstro horrível com corpo de leão, asas de morcego e cauda de escorpião capaz de disparar espinhos venenosos.</p>
                    <p>Durante a tentativa de resgate no meio de um baile escolar gelado, o Dr. Espinho me encurralou nos penhascos nevados. Thalia, Annabeth e Grover se juntaram à luta, mas a Mantícora era forte demais.</p>
                    <p>De repente, uma trombeta de caça ecoou pela floresta. As Caçadoras de Ártemis surgiram das sombras com arcos de prata brilhantes. Lideradas pela própria deusa Ártemis, elas atacaram a criatura com flechas de prata.</p>
                    <p>Desesperado, o Dr. Espinho saltou do penhasco em direção ao mar revolto. No caos do salto, ele agarrou Annabeth. Eu tentei segurá-la, mas suas mãos escorregaram e ela caiu no abismo junto com o monstro, desaparecendo na escuridão. Fiquei paralisado pela dor da perda, sabendo que nossa missão mal havia começado e eu já havia falhado com ela.</p>
                `
            }
        ]
    },
    {
        id: "batalha-labirinto",
        title: "A Batalha do Labirinto",
        originalTitle: "The Battle of the Labyrinth",
        volume: 4,
        author: "Rick Riordan",
        releaseYear: 2008,
        rating: "4.8/5",
        coverClass: "cover-batalha-labirinto",
        accentColor: "#a55eea",
        description: "O Labirinto de Dédalo é descoberto e Luke Castellan planeja usá-lo para liderar o exército de Cronos direto para o coração do Acampamento Meio-Sangue. Percy e Annabeth lideram uma expedição subterrânea para encontrar o criador do labirinto antes de Luke.",
        chapters: [
            {
                number: 1,
                title: "1. Sem querer, eu incendeio uma escola",
                content: `
                    <p class="first-paragraph">A última coisa que eu queria fazer nas férias de verão era explodir outra escola.</p>
                    <p>Mas lá estava eu, na orientação de alunos novos da Goode High School, em Nova York. Minha mãe tinha trabalhado duro para me matricular lá, e Paul Blofis, o novo namorado dela, era professor de inglês na escola, então eu prometi me comportar.</p>
                    <p>Tudo parecia estar indo bem até que vi Rachel Elizabeth Dare — a garota mortal que conseguia ver através da Névoa e que eu tinha conhecido na Represa Hoover no ano passado — na fila de entrada.</p>
                    <p>Antes que eu pudesse falar com ela, duas líderes de torcida da escola, Kelli e Tammy, me chamaram para uma sala separada. Seus olhos brilharam e seus dentes se alongaram. Elas eram Empousai, demônios vampiros que serviam a Hécate.</p>
                    <p>Elas me atacaram com garras e pernas de bronze e burro. Rachel entrou na sala por engano e me ajudou jogando um extintor de incêndio na cabeça de Kelli. Desembainhei Contracorrente e cortei Tammy, que virou pó. Mas Kelli incendiou a sala de música e escapou, gritando que eu era o responsável pela destruição da escola.</p>
                    <p>Tive que fugir pulando pela janela junto com Rachel. Annabeth me esperava do lado de fora em um carro, e ela não ficou nada feliz ao me ver acompanhado de uma garota mortal que conseguia enxergar monstros. Voltamos às pressas para o Acampamento Meio-Sangue, onde descobrimos uma passagem secreta dentro das fronteiras: a entrada para o antigo Labirinto de Dédalo.</p>
                `
            }
        ]
    },
    {
        id: "ultimo-olimpiano",
        title: "O Último Olimpiano",
        originalTitle: "The Last Olympian",
        volume: 5,
        author: "Rick Riordan",
        releaseYear: 2009,
        rating: "4.9/5",
        coverClass: "cover-ultimo-olimpiano",
        accentColor: "#d4af37",
        description: "A batalha final pelo Olimpo começa. Enquanto os deuses estão ocupados lutando contra o titã Tífon no oeste, Luke e o exército de Cronos marcham em direção a Nova York. Percy Jackson lidera os semideuses para defender o Empire State Building a todo custo.",
        chapters: [
            {
                number: 1,
                title: "1. Eu saio com um navio explosivo",
                content: `
                    <p class="first-paragraph">O fim do mundo começou quando um Pégaso pousou no capô do carro da minha mãe.</p>
                    <p>Eu estava dirigindo com Rachel Elizabeth Dare na praia de Long Island quando BlackJack pousou trazendo Charles Beckendorf, o filho de Hefesto. Havia uma missão de emergência para nós.</p>
                    <p>O navio de Luke, o <em>Princesa Andrômeda</em>, estava ancorado no porto de Nova York carregado de monstros prontos para iniciar a invasão de Manhattan. Beckendorf e eu tínhamos a tarefa de nos infiltrar no navio e explodi-lo com fogo grego.</p>
                    <p>Nós pousamos no convés à noite, mas fomos traídos. Luke e seus asseclas sabiam que estávamos vindo. Fomos encurralados por centenas de monstros e pelo próprio titã Cronos, que agora habitava o corpo de Luke.</p>
                    <p>Em um duelo desesperado no convés, percebi que Luke era imbatível. Beckendorf conseguiu alcançar o detonador do fogo grego no motor do navio, mas foi capturado. Ele olhou para mim e sinalizou para que eu pulasse na água.</p>
                    <p>Eu pulei pela balaustrada e mergulhei profundamente no oceano Atlântico no exato momento em que o navio explodiu em uma imensa bola de fogo esmeralda. O impacto da explosão submarina me deixou inconsciente, e a última imagem que tive foi a destruição do navio e o sacrifício de um dos meus melhores amigos.</p>
                `
            }
        ]
    }
];

const GLOSSARY_DATABASE = [
    {
        term: "Anaklusmos",
        translation: "Contracorrente",
        category: "Armas",
        description: "A famosa espada de Percy Jackson feita de bronze celestial, metal mortal apenas para monstros e deuses. Ela foi um presente do centauro Quíron e costumava pertencer a Hércules. Quando não está em uso, ela se disfarça como uma caneta esferográfica comum que sempre retorna ao bolso de Percy se for perdida."
    },
    {
        term: "Bronze Celestial",
        translation: "Celestial Bronze",
        category: "Materiais",
        description: "Um metal raro extraído pelos ciclope e forjado no Monte Olimpo. É letal para monstros, deuses e semideuses, mas passa inofensivamente através de mortais comuns, que são incapazes de vê-lo em sua verdadeira forma devido à Névoa."
    },
    {
        term: "A Névoa",
        translation: "The Mist",
        category: "Fenômenos",
        description: "Uma força sobrenatural que oculta a verdadeira natureza das coisas míticas dos olhos dos mortais normais. Ela faz com que espadas pareçam bastões, monstros pareçam cães ou pessoas comuns, e grandes catástrofes mágicas pareçam vazamentos de gás ou acidentes industriais."
    },
    {
        term: "Acampamento Meio-Sangue",
        translation: "Camp Half-Blood",
        category: "Locais",
        description: "Um santuário e campo de treinamento secreto localizado em Long Island, Nova York. Protegido por barreiras mágicas, é o único lugar seguro na Terra para semideuses gregos treinarem e viverem sem serem farejados constantemente por monstros."
    },
    {
        term: "Quíron",
        translation: "Chiron",
        category: "Personagens",
        description: "O lendário centauro que treinou os maiores heróis da Grécia antiga, como Aquiles, Hércules e Jasão. No mundo moderno, ele atua como diretor de atividades do Acampamento Meio-Sangue, disfarçando-se como o Sr. Brunner, um professor de latim em uma cadeira de rodas."
    },
    {
        term: "Minotauro",
        translation: "Minotaur",
        category: "Monstros",
        description: "Uma besta mitológica lendária com corpo de homem e cabeça de touro. Percy o enfrenta pela primeira vez aos 12 anos na Colina Meio-Sangue, onde o monstro aparentemente mata sua mãe. Percy o derrota arrancando um de seus chifres e apunhalando-o."
    },
    {
        term: "Sátiro",
        translation: "Satyr",
        category: "Criaturas",
        description: "Espíritos da natureza com tronco humano e pernas e chifres de bode. Eles trabalham para o Conselho dos Anciãos de Casco Fendido como 'buscadores', infiltrando-se em escolas mortais para encontrar semideuses não reclamados e escoltá-los com segurança até o Acampamento."
    },
    {
        term: "Velocino de Ouro",
        translation: "Golden Fleece",
        category: "Artefatos",
        description: "O velocino de um carneiro alado dourado dotado de poderes curativos extraordinários. É o objetivo da missão de Percy no Mar de Monstros; quando colocado nos galhos da Árvore de Thalia moribunda, ele cura o envenenamento e fortalece a barreira protetora do acampamento."
    },
    {
        term: "Cronos",
        translation: "Kronos",
        category: "Titãs",
        description: "O rei dos Titãs e pai dos deuses olímpicos originais, que o destronaram e cortaram em pedaços na primeira Titanomaquia. Suas cinzas e essência residem no Tártaro, de onde ele planeja seu retorno manipulando semideuses ressentidos como Luke Castellan."
    },
    {
        term: "Sra. O'Leary",
        translation: "Mrs. O'Leary",
        category: "Criaturas",
        description: "A única cão infernal domesticada conhecida. Pertencente originalmente a Dédalo, ela é adotada por Percy Jackson. Apesar do tamanho gigantesco de um tanque de guerra, ela é extremamente dócil com Percy e tem a habilidade de realizar 'viagem pelas sombras'."
    }
];
