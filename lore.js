// Every text is [English, Português]. The story comes from the game: nothing here gives away what it hides.
const REGIONS = {
  ember: ["Ember Reach", "Costa das Brasas"],
  quay: ["Tidewrack Quay", "Cais dos Naufrágios"],
  bells: ["Bellwake Heights", "Alto dos Sinos"],
  briar: ["Briarloom Hollow", "Vale das Silvas"],
  court: ["The Binding Court", "Pátio dos Livros"],
};

const GROUPS = {
  mages: ["Mages and heroes", "Magos e heróis"],
  people: ["People of the island", "Pessoas da ilha"],
  between: ["Between pages", "Entre páginas"],
  forces: ["Forces of Nature", "Forças da Natureza"],
};

const LORE = [
  // Mages and heroes
  {
    id: "cael", name: "Cael", group: "mages", tint: "#c2441f", home: "ember", kind: ["Fire", "Fogo"],
    quote: ["That page on your book. It was inside a furnace yesterday. I watched it burn.", "Essa página no teu livro. Ontem estava dentro de uma fornalha. Vi-a arder."], by: "Brann",
    text: [
      "A page in flames fell on the black sand of Ember Reach, beside a broken boat. It did not burn away. It went into Cael's grimoire and stayed there.\nSince the night of the storm, the fire on this coast moves against the wind. It climbs out of furnaces, walks past dry timber without touching it, and tries to close every way out.\nCael can write with it. That is why the furnace workers look at the book first, and only then at the face.",
      "Uma página em chamas caiu na areia negra da Costa das Brasas, ao pé de um barco partido. Não ardeu até ao fim. Entrou no grimório de Cael e lá ficou.\nDesde a noite da tempestade, o fogo desta costa anda contra o vento. Sai das fornalhas, passa por madeira seca sem lhe tocar e tenta fechar todas as saídas.\nCael consegue escrever com ele. Por isso, quem trabalha nas fornalhas olha primeiro para o livro e só depois para a cara.",
    ],
    spells: [["Ember Bolt", "Seta de Brasa"], ["Flame Burst", "Explosão de Fogo"], ["Fire Field", "Campo de Fogo"]],
  },
  {
    id: "neria", name: "Néria", group: "mages", tint: "#2f6fc4", home: "quay", kind: ["Water", "Água"],
    quote: ["My sister Maren took the last crossing before dawn. The boat came back. She did not.", "A minha irmã Maren fez a última travessia antes de amanhecer. O barco voltou. Ela não."], by: "Odile",
    text: [
      "At Tidewrack Quay a lantern floats against the current, and the flood gates obey orders given by people who have died.\nNéria arrives on steps covered with water, just as a ferry comes in to the pier with nobody on board. Somebody on the other side is still pulling the rope.\nThe water listens to Néria's grimoire. In a town where every wall keeps the line of an old tide, that is a gift, and it is also a reason for people to close their doors.",
      "No Cais dos Naufrágios há uma lanterna a flutuar contra a corrente, e as comportas obedecem a ordens de pessoas que já morreram.\nNéria chega por degraus cobertos de água, no momento em que uma barca atraca sem ninguém a bordo. Do outro lado, alguém continua a puxar a corda.\nA água ouve o grimório de Néria. Numa terra onde cada parede guarda a linha de uma maré antiga, isso é um dom. Também é razão para lhe fecharem a porta.",
    ],
    spells: [["Bubble Shot", "Tiro de Bolha"], ["Binding Tide", "Maré que Prende"], ["Tide Pool", "Poça de Maré"]],
  },
  {
    id: "siro", name: "Siro", group: "mages", tint: "#2b8576", home: "bells", kind: ["Wind", "Vento"],
    quote: ["That was the all-clear. And the evacuation call. At the same time.", "Aquilo foi o sinal de que está tudo bem. E o de evacuação. Ao mesmo tempo."], by: "Tavi",
    text: [
      "The page that chose Siro came in through a window, crossed the blades of a windmill and stopped in an open grimoire.\nIn Bellwake Heights nobody shouts. The town talks with bells, and hundreds of ribbons show where the wind is going. Now the mills send false messages from tower to tower. One bell tells the square to duck. The next one sends it the other way.\nSiro reads the gusts before they arrive. Somebody has to find out who is writing them.",
      "A página que escolheu Siro entrou por uma janela, passou entre as pás de um moinho e parou num grimório aberto.\nNo Alto dos Sinos ninguém grita. A povoação fala com sinos, e centenas de fitas mostram para onde vai o vento. Agora os moinhos mandam mensagens falsas de torre em torre. Um sino diz à praça que se baixe. O seguinte manda-a para o lado contrário.\nSiro lê as rajadas antes de elas chegarem. Alguém tem de descobrir quem as anda a escrever.",
    ],
    spells: [["Gale Slash", "Corte de Vendaval"], ["Cyclone Pull", "Puxão de Ciclone"], ["Updraft Dash", "Impulso do Vento"]],
  },
  {
    id: "iria", name: "Íria", group: "mages", tint: "#4c7d2b", home: "briar", kind: ["Grass", "Erva"],
    quote: ["He was picking pears this morning. Now the tree's keeping him.", "Estava a apanhar peras hoje de manhã. Agora a árvore ficou com ele."], by: "Mallow",
    text: [
      "Íria found the grimoire between the roots of a tree. A leaf came out of the ground and fitted itself into the spine, as if it had been waiting.\nBriarloom Hollow lies in a crater, under trees taller than any tower. The market is still set up and the plates are still full, but half of the stalls have nobody behind them.\nInside a pear, somebody is knocking slowly. The roots have started to keep people the way they keep seeds, and Íria's is the only book that they answer.",
      "Íria encontrou o grimório entre as raízes de uma árvore. Uma folha saiu da terra e encaixou-se na lombada, como se estivesse à espera.\nO Vale das Silvas fica dentro de uma cratera, debaixo de árvores mais altas do que qualquer torre. O mercado continua montado e os pratos continuam cheios, mas metade das bancas não tem ninguém.\nDentro de uma pera, alguém bate devagar. As raízes começaram a guardar pessoas como guardam sementes, e o livro de Íria é o único a que respondem.",
    ],
    spells: [["Thorn Dart", "Dardo de Espinho"], ["Verdant Bloom", "Flor Verdejante"], ["Root Snare", "Laço de Raízes"]],
  },
  {
    id: "varek", name: "Varek", group: "mages", tint: "#7438a8", home: "quay", kind: ["Dark · Katana", "Trevas · Katana"],
    quote: ["I held the door open for them. Something on the other side took my hand.", "Segurei-lhes a porta aberta. Alguma coisa do outro lado agarrou-me a mão."],
    text: [
      "Three people got off Odile's ferry. Their shadows stayed on the bench.\nThe marks lead under Highwater Arch, to a temple where nobody should row. Varek is there, holding a door with a katana so fast that it can cut a shadow from its owner. Varek opened that door to let people through. What was on the other side was very polite, and it did not let go.\nVarek speaks little and counts carefully. There are three people to give back.",
      "Três pessoas saíram da barca da Odile. As sombras delas ficaram no banco.\nAs marcas levam a um templo debaixo do Arco da Maré Alta, onde ninguém devia remar. Varek está lá, a segurar uma porta com uma katana tão rápida que separa uma sombra de quem a traz. Abriu essa porta para deixar passar pessoas. O que estava do outro lado foi muito bem-educado, e não largou.\nVarek fala pouco e conta com cuidado. Há três pessoas para devolver.",
    ],
    spells: [["Dark Slash", "Corte Sombrio"], ["Black Prison", "Prisão Negra"], ["Shadow Step", "Passo de Sombra"], ["Dimension Slash", "Corte Dimensional"]],
  },
  {
    id: "solenne", name: "Solenne", group: "mages", tint: "#9a6a10", home: "bells", kind: ["Light · Lance", "Luz · Lança"],
    quote: ["It isn't falling. It has only forgotten which way down is.", "Não está a cair. Só se esqueceu de que lado fica o chão."],
    text: [
      "Three pieces of the sun fell on the roofs of Bellwake Heights. Since then the day starts again every time the bell rings, and Tavi has said good morning twice.\nHigh above, Solenne holds out a lance. Three shadows flew past with nobody attached to them. “Hold on,” said Solenne. So they held on, and Solenne has been holding on ever since.\nSolenne talks to frightened things the way that others talk to horses. After so many mornings in a row, one wish is left: to see a sun go down.",
      "Três pedaços do sol caíram nos telhados do Alto dos Sinos. Desde então, o dia recomeça de cada vez que o sino toca, e Tavi já deu os bons-dias duas vezes.\nLá em cima, Solenne estende uma lança. Passaram três sombras a voar, sem ninguém agarrado a elas. “Segurem-se”, disse Solenne. E elas seguraram-se, e Solenne segura-as desde então.\nSolenne fala com o que tem medo como outros falam com cavalos. Depois de tantas manhãs seguidas, só lhe resta um desejo: ver um sol a pôr-se.",
    ],
    spells: [["Daybreak Thrust", "Estocada de Luz"], ["Sunspindle", "Fuso do Sol"], ["Lantern Guard", "Lanterna Guardiã"], ["Divine Judgment", "Juízo Divino"]],
  },
  {
    id: "rokan", name: "Rokan", group: "mages", tint: "#a83a16", home: "ember", kind: ["Magma · Hammer", "Magma · Martelo"],
    quote: ["Leave the seam. That's where the heat gets out.", "Deixa a fenda. É por ali que o calor sai."],
    text: [
      "At Ashworks every hammer has been stopped, and the blows go on. Three at a time, from below, hard enough to make the rivets jump.\nUnder the mountain there is a forge, and in the forge sits Rokan, who would gladly get up and help. But if Rokan gets up, so does the floor.\nEverybody wants to fill the crack in Rokan's hammer. It looks like a mistake. Rokan knows better: whatever has no way out ends up breaking. Rokan is not fast. Rokan gets there, and then stays.",
      "Nas Forjas da Cinza pararam todos os martelos, e as pancadas continuam. Três de cada vez, vindas de baixo, com força para fazer saltar os rebites.\nDebaixo da montanha há uma forja, e na forja está Rokan, que se levantava de boa vontade para ajudar. Mas, se Rokan se levanta, o chão também se levanta.\nToda a gente quer encher a fenda do martelo de Rokan. Parece um defeito. Rokan sabe que não é: o que não tem por onde sair acaba por partir. Rokan não é de correr. Chega lá, e depois fica.",
    ],
    spells: [["Rivet Blow", "Golpe de Rebite"], ["Slag Run", "Rio de Escória"], ["Bellows Swing", "Golpe de Fole"], ["World Eruption", "Erupção da Terra"]],
  },
  {
    id: "iska", name: "Iska", group: "mages", tint: "#2c7894", home: "briar", kind: ["Frost · Bow", "Gelo · Arco"],
    quote: ["I told him he could keep the winter. I should have shown him where it ends.", "Eu disse-lhe que podia ficar com o inverno. Devia ter-lhe mostrado onde acaba."],
    text: [
      "In Briarloom Hollow the soup froze halfway to the table. Under the ice there is a second village, upside down.\nSeeds need a cold spell, so Iska made a bargain with a very old and very tidy dragon. He keeps the winter, the valley keeps the spring, and there is a line on the ground between the two. Then the frost covered the line.\nIska draws straight lines with a bow and a thread, and has a dry joke for every kind of cold. It is mostly personality, says Iska.",
      "No Vale das Silvas, a sopa gelou a meio caminho da mesa. Debaixo do gelo há uma segunda aldeia, de pernas para o ar.\nAs sementes precisam de um tempo de frio, por isso Iska fez um acordo com um dragão muito velho e muito arrumado. Ele fica com o inverno, o vale fica com a primavera, e há uma linha no chão entre os dois. Depois, a geada tapou a linha.\nIska traça linhas direitas com um arco e um fio, e tem uma piada seca para cada tipo de frio. É sobretudo feitio, diz Iska.",
    ],
    spells: [["Rime Arrow", "Flecha de Geada"], ["Sleet Fan", "Leque de Granizo"], ["Hoarfrost Thread", "Fio de Geada"], ["Eternal Winter", "Inverno Eterno"]],
  },
  {
    id: "bram", name: "Bram", group: "mages", tint: "#8a4f1c", home: "quay", kind: ["Chain", "Corrente"],
    quote: ["I hold things. It's all I do, but I do it a lot.", "Eu seguro coisas. É só o que faço, mas faço-o muito."],
    text: [
      "The storm took every mooring post on the east side of the quay. Three boats were tied there, and they have not drifted away. Odile wants to know why.\nThe reason is Bram, who had a chain, and saw that there were people asleep in the last boat. That was three days ago. Bram would shake your hand, but then the Petunia would be lost.\nBram has never stopped to count how many people are left adrift because somebody's arms were tired. Bram sings while tying knots. Things tend to turn up.",
      "A tempestade levou todos os postes de amarração do lado leste do cais. Estavam lá três barcos, e não foram à deriva. A Odile quer saber porquê.\nA razão é Bram, que tinha uma corrente e viu que havia gente a dormir no último barco. Foi há três dias. Bram apertava-te a mão, mas depois perdia-se o Petúnia.\nBram nunca parou para contar quanta gente fica à deriva porque alguém tinha os braços cansados. Canta enquanto amarra. Costuma aparecer bicharada.",
    ],
    spells: [["Anchor Swing", "Golpe de Âncora"], ["Haul Line", "Cabo de Reboque"], ["Homeward Anchor", "Âncora de Volta"], ["Anchor Prison", "Prisão de Âncoras"]],
  },
  {
    id: "taren", name: "Taren", group: "mages", tint: "#86690a", home: "bells", kind: ["Lightning", "Relâmpago"],
    quote: ["Can't stand still. If I stand still, it catches up.", "Não posso parar. Se eu parar, ele apanha-me."],
    text: [
      "Tavi's letters are arriving before Tavi has sent them, a little burnt at the corners.\nTaren carries them. Taren was late once: one letter, one minute, and a bridge with people on it. So Taren asked a storm for speed. The storm said yes. It did not say that it would come along.\nNow the thunder is always one step behind. Taren has only ever seen the square of Bellwake as a stripe, and reads the same old letter before every run.",
      "As cartas de Tavi andam a chegar antes de Tavi as mandar, um pouco queimadas nos cantos.\nQuem as leva é Taren. Chegou tarde uma vez: uma carta, um minuto, e uma ponte com gente em cima. Por isso pediu velocidade a uma tempestade. Ela disse que sim. Não disse que vinha também.\nAgora o trovão anda sempre um passo atrás. Taren só conhece a praça do Alto dos Sinos como um risco, e lê a mesma carta antiga antes de cada corrida.",
    ],
    spells: [["Fork Spark", "Faísca do Diapasão"], ["Thunderclap", "Estrondo"], ["Arc Step", "Passo do Raio"], ["Thunder God", "Deus do Trovão"]],
  },
  {
    id: "ysel", name: "Ysel", group: "mages", tint: "#5b6a94", home: "briar", kind: ["Mirror", "Espelho"],
    quote: ["Don't look for me in the panes, I'm not there. It saves a great deal on combs.", "Não me procures nos vidros, não estou lá. Poupa-se imenso em pentes."],
    text: [
      "Mallow looks into the soup and nobody looks back. In the glasshouse there are five mirrors, a foil, and somebody bowing to an audience of one.\nYsel's reflection was the first to go. Ysel lent it, for one night, to somebody who had to look brave. The show ended, but the reflection had grown fond of applause. Now it collects other people's.\nYsel has come to give them all back, with excellent manners and a speech that has a pause in it.",
      "Mallow olha para a sopa e ninguém olha de volta. Na estufa há cinco espelhos, um florete e alguém a fazer vénias a um público de uma só pessoa.\nO reflexo de Ysel foi o primeiro a ir. Ysel emprestou-o, por uma noite, a alguém que precisava de parecer valente. O espetáculo acabou, mas o reflexo tinha tomado gosto aos aplausos. Agora coleciona os dos outros.\nYsel veio devolvê-los todos, com excelentes maneiras e um discurso que tem uma pausa e tudo.",
    ],
    spells: [["Glass Foil", "Florete de Vidro"], ["Shard Ricochet", "Ricochete"], ["Silver Guard", "Guarda de Prata"], ["Infinite Reflection", "Reflexo Infinito"]],
  },
  {
    id: "maelis", name: "Maelis", group: "mages", tint: "#5a3f9e", home: "ember", kind: ["Gravity", "Gravidade"],
    quote: ["Forgive me if I do not shake hands. I am using this one.", "Não leves a mal que não te estenda a mão. Esta está ocupada."],
    text: [
      "Pip dropped a spanner, and it has not landed yet.\nEleven years ago, the hill under Maelis's observatory gave way. There was a town below, and it was supper time. So Maelis told the tower that down was the other way, and the tower believed it.\nMaelis has walked ever since with one hand raised and a tower overhead, looking for a place with nobody underneath. There is always somebody underneath. It is, says Maelis, the best and the worst thing to know about the world.",
      "Pip deixou cair uma chave inglesa, e ela ainda não chegou ao chão.\nHá onze anos, o monte debaixo do observatório de Maelis cedeu. Em baixo havia uma cidade, e era hora de jantar. Por isso Maelis disse à torre que para baixo era para o outro lado, e a torre acreditou.\nDesde então, Maelis anda com uma mão levantada e uma torre por cima da cabeça, à procura de um sítio sem ninguém por baixo. Há sempre alguém por baixo. Diz que é o melhor e o pior que se sabe do mundo.",
    ],
    spells: [["Fallen Weight", "Peso Caído"], ["Slow Orbit", "Órbita Lenta"], ["Featherfall", "Passo sem Peso"], ["Black Hole", "Buraco Negro"]],
  },
  {
    id: "sorrel", name: "Sorrel", group: "mages", tint: "#4f7415", home: "quay", kind: ["Poison", "Veneno"],
    quote: ["Please don't touch the seventh cup, it is winning.", "Não toques no sétimo copo, por favor, está a ganhar."],
    text: [
      "Half the quay has fallen asleep over breakfast, and somebody in a worn palace suit is tasting the water from a row of little cups. Pear, then copper, then a sort of Tuesday afternoon.\nSorrel tastes things so that other people don't have to find out. It began in a palace, where nobody had ever asked what the soup did to the taster. After the ninth poison Sorrel stopped falling over. After the thirtieth, Sorrel began to like some of them.\nCures are another matter. They taste far worse.",
      "Metade do cais adormeceu ao pequeno-almoço, e alguém com um fato de palácio já gasto prova a água numa fila de copinhos. Pera, depois cobre, depois uma espécie de terça à tarde.\nSorrel prova coisas para que os outros não tenham de descobrir. Começou num palácio, onde nunca ninguém perguntou o que a sopa fazia a quem a provava. Ao nono veneno deixou de cair para o lado. Ao trigésimo começou a gostar de alguns.\nCom as curas é diferente. Sabem muito pior.",
    ],
    spells: [["Bitter Dart", "Dardo Amargo"], ["Green Vapour", "Vapor Verde"], ["Taster's Cup", "Copo de Prova"], ["The Last Course", "O Último Prato"]],
  },
  {
    id: "beryl", name: "Beryl", group: "mages", tint: "#1c7f78", home: "ember", kind: ["Crystal", "Cristal"],
    quote: ["Not fast. But I do not stop, either.", "Depressa, não. Mas também não paro."],
    text: [
      "The Glass Beach has been humming, and Brann knows the tune.\nBeryl has been sitting there since the glass was warm. Beryl was a smith in a hurry, and everything made in a hurry broke in somebody's hands. So Beryl sat down to learn how a crystal does it. It does it by not stopping. That is all.\nAfter so long, there are crystals on Beryl's shoulders and a small crab living in one of them. A good morning takes a while to arrive. It began when Beryl saw you on the path.",
      "A Praia de Vidro anda a cantarolar, e Brann conhece a melodia.\nBeryl está lá desde que o vidro ainda estava quente. Trabalhava na forja, sempre com pressa, e tudo o que fazia com pressa partia-se nas mãos de alguém. Por isso sentou-se, para aprender como faz um cristal. Faz assim: não para. Mais nada.\nAo fim de tanto tempo, tem cristais nos ombros e um caranguejo pequeno a viver num deles. Os bons-dias demoram a chegar. Começou a dizê-los quando te viu no caminho.",
    ],
    spells: [["Clear Spike", "Espigão Claro"], ["Facet Wall", "Muro de Facetas"], ["Resonance", "Ressonância"], ["Glass Cathedral", "Catedral de Vidro"]],
  },
  {
    id: "ruvane", name: "Ruvane", group: "mages", tint: "#b01f3c", home: "briar", kind: ["Blood", "Sangue"],
    quote: ["It is the same thread, you know. It only depends on which end you pull.", "E o fio é o mesmo, sabes. Só depende de que ponta se puxa."],
    text: [
      "Everybody that Fen woke up has the same heartbeat. It belongs to Ruvane, and it is on loan.\nThey slept for a long time, and a heart forgets. So Ruvane's beats, and theirs remember how. It takes a few days. Ruvane had done it with one person, never with twenty-six, and by now can feel the neighbour's knee when there is a draught.\nThe whole family can do this. They are feared for it, because they think that it is for taking. When people learn what Ruvane does, they usually lock the door.",
      "Todas as pessoas que Fen acordou têm o mesmo bater de coração. É o de Ruvane, e é emprestado.\nDormiram muito tempo, e o coração esquece-se. Por isso o de Ruvane bate, e os outros vão-se lembrando. Leva uns dias. Já o tinha feito com uma pessoa, nunca com vinte e seis, e agora sente o joelho da vizinha quando há corrente de ar.\nToda a família sabe fazer isto. Têm-lhes medo, porque acham que serve para tirar. Quando sabem o que Ruvane faz, as pessoas costumam trancar a porta.",
    ],
    spells: [["Red Thread", "Fio Vermelho"], ["Borrowed Beat", "Batida Emprestada"], ["Tied Fates", "Destinos Atados"], ["One Heart", "Um Só Coração"]],
  },
  {
    id: "elior", name: "Elior", group: "mages", tint: "#3b4fa3", home: "bells", kind: ["Star", "Estrela"],
    quote: ["Softly. It has only just stopped crying.", "Baixinho. Só agora parou de chorar."],
    text: [
      "There is a hole in Orson's roof, and one in the sky.\nA star stays up as long as somebody knows that it is there. There are a great many, and people look at the same twelve. So Elior looks at the others, and counts them every night from left to right.\nLast night Elior was tired and counted a lamp in a window by mistake. The sum came out right, and one star was left over. It heard Elior say that the counting was done. Now it sits in the ruins of the roof, it is fond of gossip, and it would like to go home.",
      "Há um buraco no telhado de Orson, e outro no céu.\nUma estrela fica lá em cima enquanto alguém souber que ela existe. São muitíssimas, e as pessoas olham sempre para as mesmas doze. Por isso Elior olha para as outras, e conta-as todas as noites, da esquerda para a direita.\nOntem estava com sono e contou por engano uma luz numa janela. A conta deu certa e sobrou uma estrela, que ouviu Elior dizer que tinha acabado. Agora está no que resta do telhado, gosta de mexericos e quer ir para casa.",
    ],
    spells: [["Small Stars", "Estrelinhas"], ["Shooting Star", "Estrela Cadente"], ["Star Trail", "Rasto de Estrelas"], ["Every Star at Once", "Todas as Estrelas"]],
  },

  // People of the island
  {
    id: "odile", name: "Odile", group: "people", tint: "#1f6d80", home: "quay", kind: ["Keeper of the ferry", "Guarda da barca"],
    quote: ["They say the tide takes who it takes. Maren never let the tide take a bucket.", "Dizem que a maré leva quem tem de levar. A Maren nunca deixou a maré levar nem um balde."],
    text: [
      "Odile takes people across the canals, and speaks in short sentences full of boats, tides and rope. The oar is almost as tall as she is.\nWhen her sister's ferry comes back empty, Odile does not leave the pier. If Maren returned and found nobody there, she might think that Odile had given up.\nOdile wants to keep the family together. She also likes to decide everything for Maren, and does not always see the difference.",
      "A Odile atravessa pessoas pelos canais e fala em frases curtas, cheias de barcos, marés e cordas. O remo é quase da altura dela.\nQuando a barca da irmã volta vazia, a Odile não larga o pontão. Se a Maren voltasse e não encontrasse ninguém, podia pensar que ela tinha desistido.\nA Odile quer manter a família unida. Também gosta de decidir tudo pela Maren, e nem sempre vê a diferença.",
    ],
  },
  {
    id: "maren", name: "Maren", group: "people", tint: "#1f6d80", home: "quay", kind: ["Keeper of the lantern", "Guarda da lanterna"],
    quote: ["I painted the tide from the inside. Did you notice?", "Pintei a maré por dentro. Reparaste?"],
    text: [
      "Maren took the last crossing before dawn, and only the boat came back.\nShe notices what others walk past. She corrects words, asks whether you saw it too, and carries a square lantern whose glass she painted herself. What she wants to know is why the flooded archive holds memories of people who are still alive.\nShe has one bad habit. When she thinks that somebody will stop her from looking into something, she tells them nothing.",
      "A Maren fez a última travessia antes de amanhecer, e só o barco voltou.\nRepara naquilo por que os outros passam sem ver. Corrige palavras, pergunta se tu também viste e anda com uma lanterna quadrada, com o vidro pintado por ela. Quer saber porque é que o arquivo inundado guarda memórias de pessoas que ainda estão vivas.\nTem um mau hábito. Quando acha que alguém a vai impedir de investigar, não conta nada.",
    ],
  },
  {
    id: "brann", name: "Brann", group: "people", tint: "#a83a16", home: "ember", kind: ["In charge of the furnaces", "À frente das fornalhas"],
    quote: ["Look, do not touch. Anything that glows is above six hundred degrees.", "Olha, não mexas. Tudo o que brilha está acima dos seiscentos graus."],
    text: [
      "Brann speaks in measures, temperatures and orders, and wears gloves the size of buckets.\nThe workshops of Ember Reach have to stay open. If they close, people will have to leave the coast, and Brann has kept them open through everything, including things that should perhaps have been said aloud.\nA furnace tells you when it is angry. Brann finds it harder to say when a furnace is out of control.",
      "Brann fala em medidas, temperaturas e ordens, e usa luvas do tamanho de baldes.\nAs oficinas da Costa das Brasas têm de ficar abertas. Se fecharem, as pessoas vão ter de deixar a costa, e Brann manteve-as abertas apesar de tudo, até de coisas que talvez devesse ter dito em voz alta.\nUma fornalha avisa quando está zangada. A Brann custa mais dizer quando perdeu o controlo de uma.",
    ],
  },
  {
    id: "pip", name: "Pip", group: "people", tint: "#a83a16", home: "ember", kind: ["Maker of lenses", "Fabrico de lentes"],
    quote: ["Don't move. Actually, move a little. You're standing in tomorrow's invention.", "Não te mexas. Quer dizer, mexe-te um bocadinho. Estás em cima da invenção de amanhã."],
    text: [
      "Pip starts to explain something, stops, and comes back with a better idea. There is a frame of lenses on Pip's back and one sleeve is always higher than the other.\nThe heat of the furnaces goes up the chimney, and then, this is the good part, nobody has any idea where. Pip wants to build a lens that can see it.\nThe closer the discovery, the less careful Pip becomes. Pip put a hand on a mould this morning and still has most of the hand.",
      "Pip começa a explicar uma coisa, para e volta com uma ideia melhor. Traz uma armação de lentes às costas e uma manga sempre mais acima do que a outra.\nO calor das fornalhas sobe pela chaminé e depois, esta é que é a parte boa, ninguém faz ideia para onde vai. Pip quer construir uma lente que o veja.\nQuanto mais perto está a descoberta, menos cuidado tem. Hoje de manhã pôs a mão num molde, e ainda tem quase a mão toda.",
    ],
  },
  {
    id: "tavi", name: "Tavi", group: "people", tint: "#2b8576", home: "bells", kind: ["Runner of the bells", "Recados entre sinos"],
    quote: ["I know the route. Mostly. I know where it ends.", "Eu sei o caminho. Quase todo. Sei onde acaba."],
    text: [
      "Tavi talks as fast as Tavi runs, repeats things, corrects them, and carries a round bag that is bigger than Tavi.\nThe dream is to carry the official messages of Bellwake Heights. For now it is letters, errands, and stairs, a great many stairs.\nTavi says “understood” a lot. Tavi says it even without having understood, and in a town where the bells have started to lie, that could cost somebody dearly.",
      "Tavi fala tão depressa como corre, repete, corrige-se, e leva às costas uma mochila redonda maior do que o próprio corpo.\nO sonho é levar as mensagens oficiais do Alto dos Sinos. Por agora são cartas, recados e escadas, muitas escadas.\nTavi diz “entendido” muitas vezes. Diz mesmo quando não entendeu, e numa terra onde os sinos começaram a mentir isso pode sair caro a alguém.",
    ],
  },
  {
    id: "orson", name: "Orson", group: "people", tint: "#2b8576", home: "bells", kind: ["Maker of the bells", "Fabrico dos sinos"],
    quote: ["Do not trust your ears. I never have.", "Não confies nos teus ouvidos. Eu nunca confiei nos meus."],
    text: [
      "Orson made every bell in this town and has never heard one. Orson is deaf, reads lips, writes notes, and listens with a hand on the bench and both feet on the floor.\nSince the storm, the west bell says something that Orson never taught it.\nYears ago an alarm ended very badly. Orson has not forgotten, and would rather look after the machines alone than leave them to somebody who is still learning.",
      "Orson fez todos os sinos desta terra e nunca ouviu nenhum. Tem surdez, lê os lábios, escreve bilhetes e escuta com a mão na bancada e os dois pés no chão.\nDesde a tempestade, o sino oeste diz uma coisa que Orson nunca lhe ensinou.\nHá anos, um alarme acabou muito mal. Orson não se esqueceu, e prefere tratar dos mecanismos sem ajuda a deixá-los a quem ainda está a aprender.",
    ],
  },
  {
    id: "mallow", name: "Mallow", group: "people", tint: "#4c7d2b", home: "briar", kind: ["The orchard kitchen", "A cozinha do pomar"],
    quote: ["Oh, good, hands. You have hands. Come here, love, come and listen to this.", "Ai, que bom, mãos. Tu tens mãos. Anda cá, meu bem, anda ouvir isto."],
    text: [
      "Mallow knows what everybody in Briarloom Hollow likes to eat, and keeps supper warm for those who are late. Some have been late for days.\nThe wish is a simple one: the whole village at the same table again.\nMallow looks after everyone, all the time, even when what is needed is a hard decision and not another bowl of soup. Nobody has yet found a polite way to say so.",
      "Mallow sabe o que cada pessoa do Vale das Silvas gosta de comer, e guarda o jantar quente para quem se atrasa. Há quem esteja atrasado há dias.\nO desejo é simples: a povoação inteira outra vez à mesma mesa.\nMallow cuida de toda a gente, a toda a hora, mesmo quando é precisa uma decisão difícil e não outra tigela de sopa. Ainda ninguém arranjou maneira simpática de lho dizer.",
    ],
  },
  {
    id: "fen", name: "Fen", group: "people", tint: "#4c7d2b", home: "briar", kind: ["Keeper of the seeds", "Guarda das sementes"],
    quote: ["A seed can wait fifty years. A hungry child cannot. I know that.", "Uma semente pode esperar cinquenta anos. Uma criança com fome não. Eu sei."],
    text: [
      "On the ninth there was snow on this bed. On the tenth there were ripe beans. Fen would like to know what happened in between, and has written down the hour.\nFen looks after the last seeds from before the grimoire tore. They still know how to flower.\nFen thinks in seasons and in decades, and speaks with care, dates included. Sometimes the future seems so important that it is hard to look at who is hungry today.",
      "No dia nove havia neve neste canteiro. No dia dez havia feijões maduros. Fen gostava de saber o que se passou pelo meio, e tomou nota da hora.\nGuarda as últimas sementes de antes de o grimório se rasgar. Ainda sabem dar flor.\nFen pensa em estações e em décadas, e fala com cuidado, datas incluídas. Às vezes o futuro parece tão importante que custa olhar para quem tem fome hoje.",
    ],
  },
  {
    id: "edrin", name: "Edrin Vale", group: "people", tint: "#8a5710", home: "court", kind: ["The last binder", "A última encadernação"],
    quote: ["I taught him how to write a rule. I never taught him when to stop.", "Ensinei-lhe como se escreve uma regra. Nunca lhe ensinei quando parar."],
    text: [
      "The binder looks after the grimoire that keeps the island in order, and writes in a journal who asked for each change, why, and what could go wrong.\nEdrin Vale was the last. Edrin had ink on both hands, a binding needle on the coat, the patience of a teacher, and one apprentice.\nOn the night that the journal tore, Edrin was in the workshop. Six months have passed. Nobody on the four shores has seen Edrin since.",
      "Quem encaderna guarda o grimório que mantém a ilha em ordem, e escreve num diário quem pediu cada mudança, porquê, e o que podia correr mal.\nEdrin Vale foi a última pessoa a fazê-lo. Tinha tinta nas duas mãos, uma agulha de encadernar no casaco, a paciência de quem ensina e um aprendiz.\nNa noite em que o diário se rasgou, Edrin estava na oficina. Passaram seis meses. Desde então, ninguém nas quatro costas viu Edrin.",
    ],
  },
  {
    id: "silas", name: "Silas Rook", group: "people", tint: "#665c76", home: "court", kind: ["The copyist", "O copista"],
    quote: ["You call it a choice because you haven't seen what it costs.", "Chamas-lhe escolha porque não viste o que ela custa."],
    text: [
      "Silas Rook grew up in a village that is no longer there. An old flood gate gave way.\nHe learned to copy and to bind with Edrin Vale. Since the storm he has been seen on all four shores, in a very straight white coat, with black gloves and a case full of papers. He says that he is looking for the missing binder.\nHe is polite, calm and tidy. Sometimes he repeats a sentence that you said yourself, with one word changed.",
      "Silas Rook cresceu numa aldeia que já não existe. Uma comporta antiga cedeu.\nAprendeu a copiar e a encadernar com Edrin Vale. Desde a tempestade, tem sido visto nas quatro costas, com um casaco branco muito direito, luvas pretas e uma pasta cheia de papéis. Diz que procura quem desapareceu da oficina.\nÉ educado, calmo e arrumado. Às vezes repete uma frase que foste tu a dizer, com uma palavra trocada.",
    ],
  },

  // Between pages
  {
    id: "liora", name: "Liora", group: "between", tint: "#7438a8", kind: ["Maps and special arts", "Mapas e artes especiais"],
    quote: ["I can find any place on this island. Except the one on my letters.", "Encontro qualquer sítio desta ilha. Menos o das minhas cartas."],
    text: [
      "A violet paper moth comes first. Behind it come a hat with a compass, a bag of rolled maps, and Liora, who has drawn every shortcut on the island.\nOne street is missing. The street where Liora grew up vanished from the atlas on the night that the journal tore. Her mother's letters still arrive, folded into moths, and none of them has an address.\nLiora teaches arts that belong to no element: to walk into a dream, to fold a map until two places touch, to keep a sound, to stitch back four seconds. Each lesson finds a piece of the way.",
      "Primeiro vem uma traça de papel violeta. Atrás dela vêm um chapéu com uma bússola, um saco de mapas enrolados e a Liora, que já desenhou todos os atalhos da ilha.\nFalta uma rua. Aquela onde a Liora cresceu desapareceu do atlas na noite em que o diário se rasgou. As cartas da mãe continuam a chegar, dobradas em forma de traça, e nenhuma traz morada.\nA Liora ensina artes que não são de nenhum elemento: entrar num sonho, dobrar um mapa até dois sítios se tocarem, guardar um som, coser quatro segundos para trás. Cada lição encontra um pedaço do caminho.",
    ],
    spells: [["Dreamweaving", "Tecer Sonhos"], ["Wayfold", "Dobra-Caminhos"], ["Echo", "Eco"], ["Time Stitch", "Ponto do Tempo"]],
  },
  {
    id: "azrath", name: "Azrath", group: "between", tint: "#8c2430", kind: ["The Demon King", "O Rei dos Demónios"], veiled: true,
    text: [
      "This page is burnt at the edges, and somebody has pressed it shut.\nWhat can still be read: a crown. Chains. A door that must not be opened by one person alone.\nThe rest is waiting in the game, beneath the ink.",
      "Esta página está queimada nas pontas, e alguém a prensou para ficar fechada.\nO que ainda se lê: uma coroa. Correntes. Uma porta que uma pessoa sozinha não deve abrir.\nO resto está à espera no jogo, debaixo da tinta.",
    ],
  },

  // Forces of Nature
  {
    id: "veyra", name: "Veyra", group: "forces", tint: "#2b8576", home: "bells", kind: ["Wind", "Vento"],
    quote: ["Can you hear the wind when it carries no sound?", "Consegues ouvir o vento quando não traz som?"],
    text: [
      "Before the first grimoire, four beings of pure mana held up the island. People learned to write magic by looking at the marks that they left behind. Veyra's were in the sky.\nWhen a wind grimoire reaches its limit, a question appears on the last page, in nobody's hand.\nIn Bellwake Heights, Orson feels a bell shaking the floor. Tavi, who hears everything, hears nothing at all.",
      "Antes do primeiro grimório, quatro seres de mana pura sustentavam a ilha. As pessoas aprenderam a escrever magia a olhar para as marcas que eles deixavam. As de Veyra estavam no céu.\nQuando um grimório de vento chega ao limite, aparece uma pergunta na última página, com letra de ninguém.\nNo Alto dos Sinos, Orson sente um sino a abanar o chão. Tavi, que ouve tudo, não ouve nada.",
    ],
    spells: [["Sky Unbound", "Céu Liberto"]],
  },
  {
    id: "pyraxis", name: "Pyraxis", group: "forces", tint: "#a83a16", home: "ember", kind: ["Fire", "Fogo"],
    quote: ["What will you keep warm when the fire is yours?", "O que vais manter quente quando o fogo for teu?"],
    text: [
      "Pyraxis left marks in the ashes, and from them people learned to write fire.\nThe question comes in letters that are still warm.\nAt Ember Reach the great furnace burns all day and gives no heat. There are footprints of glass on the ground, and they lead away from the workshops. Something is drinking the flame, and Brann would like to know how large it is going to get.",
      "Pyraxis deixou marcas nas cinzas, e foi com elas que as pessoas aprenderam a escrever fogo.\nA pergunta chega em letras ainda quentes.\nNa Costa das Brasas, a fornalha grande arde o dia todo e não aquece. Há pegadas de vidro no chão, que se afastam das oficinas. Alguma coisa anda a beber a chama, e Brann gostava de saber de que tamanho vai ficar.",
    ],
    spells: [["Sunforge", "Forja Solar"]],
  },
  {
    id: "thalune", name: "Thalune", group: "forces", tint: "#2f6fc4", home: "quay", kind: ["Water", "Água"],
    quote: ["Whose hand will you take when the sea turns upside down?", "Que mão vais agarrar quando o mar se virar ao contrário?"],
    text: [
      "Thalune wrote in the foam, and every tide rubbed it out and wrote it again.\nThe question is in ink that will not dry.\nFrom Tidewrack Quay, Odile has seen a boat that was lost long ago. It is sailing with its keel towards the sky, over a wave that does not fall. There is a passenger list in the archive, and there are lights on board.",
      "Thalune escrevia na espuma, e cada maré apagava e voltava a escrever.\nA pergunta vem em tinta que não seca.\nDo Cais dos Naufrágios, a Odile viu um barco que se perdeu há muito. Navega de quilha para o céu, por cima de uma onda que não cai. Há uma lista de passageiros no arquivo, e há luzes a bordo.",
    ],
    spells: [["Moonfall Tide", "Maré do Luar"]],
  },
  {
    id: "orrun", name: "Orrun", group: "forces", tint: "#4c7d2b", home: "briar", kind: ["Earth and Grass", "Terra e Erva"],
    quote: ["Would you still carry them if they never knew your name?", "Continuavas a carregá-los se nunca soubessem o teu nome?"],
    text: [
      "Orrun's marks were in the roots, where few people look.\nThe question is pressed into the paper, like a leaf.\nOne morning, in Briarloom Hollow, all the trees of the orchard are somewhere else. Fen has measured it twice. Trees do not walk. It must be that something underneath them does.",
      "As marcas de Orrun estavam nas raízes, para onde pouca gente olha.\nA pergunta vem prensada no papel, como uma folha.\nUma manhã, no Vale das Silvas, todas as árvores do pomar estão noutro sítio. Fen mediu duas vezes. As árvores não andam. Só pode ser alguma coisa por baixo delas.",
    ],
    spells: [["Worldroot", "Raiz do Mundo"]],
  },
];
