const albuns = document.querySelectorAll(".album");

const titulo = document.getElementById("titulo");
const anterior = document.getElementById("anterior");
const proximo = document.getElementById("proximo");
const informacoes = document.getElementById("informacoes");
const descricao = document.getElementById("descricao");
const musicas = document.getElementById("musicas");

const dadosAlbuns = [
    {
        nome: "Gorillaz",
        informacoes: "Álbum de estreia do Gorillaz - 2001",
        descricao: "O primeiro álbum apresenta o universo musical do Gorillaz, misturando hip-hop, rock alternativo, dub e música eletrônica.",
        musicas: [
            "Re-Hash",
            "5/4",
            "Tomorrow Comes Today",
            "New Genius (Brother)",
            "Clint Eastwood",
            "Man Research (Clapper)",
            "Punk",
            "Sound Check (Gravity)",
            "Double Bass",
            "Rock the House",
            "19-2000",
            "Latin Simone (Que Pasa Contigo)",
            "Starshine",
            "Slow Country",
            "M1 A1"
        ]
    },
    {
        nome: "Demon Days",
        informacoes: "Segundo álbum de estúdio - 2005",
        descricao: "Mais sombrio e conceitual que seu antecessor, Demon Days explora temas como guerra, consumismo, violência, degradação ambiental e decadência social. Produzido em colaboração com Danger Mouse, o álbum combina hip-hop, rock, eletrônica e elementos de música mundial. Entre seus maiores destaques estão Feel Good Inc., DARE e Dirty Harry.",
        musicas: [
            "Intro",
            "Last Living Souls",
            "Kids With Guns",
            "O Green World",
            "Dirty Harry",
            "Feel Good Inc.",
            "El Mañana",
            "Every Planet We Reach Is Dead",
            "November Has Come",
            "All Alone",
            "White Light",
            "DARE",
            "Fire Coming Out of a Monkey's Head",
            "Don't Get Lost in Heaven",
            "Demon Days"
        ]
    },
    {
        nome: "Plastic Beach",
        informacoes: "Terceiro álbum de estúdio - 2010",
        descricao: "Construído em torno de uma ilha artificial formada por lixo e resíduos plásticos, Plastic Beach aborda a poluição, o consumismo e a relação destrutiva da humanidade com o meio ambiente. Musicalmente, é um dos projetos mais ambiciosos da banda, reunindo pop, hip-hop, eletrônica, orquestrações e influências de diferentes culturas. O disco conta com participações de artistas como Snoop Dogg, Lou Reed, Bobby Womack e Little Dragon.",
        musicas: [
            "Orchestral Intro",
            "Welcome to the Plastic Beach",
            "White Flag",
            "Rhistone Eyes",
            "Stylo",
            "Superfast JellyFish",
            "Empire Ants",
            "Glitter Freeze",
            "Some Kind of Nature",
            "On Melancholy Hill",
            "Broken",
            "Sweepstakes",
            "Plastic Beach",
            "To Binge",
            "Cloud of Unknowing",
            "Pirate Jet"
        ]
    },
    {
        nome: "The Fall",
        informacoes: "Quarto álbum de estúdio - 2010",
        descricao: "Gravado principalmente durante a turnê norte-americana de 2010, The Fall nasceu de experimentações feitas por Damon Albarn utilizando um iPad. Com uma abordagem mais intimista e atmosférica, o álbum mistura música eletrônica, ambient, sintetizadores e elementos experimentais. Diferente dos lançamentos anteriores, apresenta uma produção mais espontânea, refletindo as experiências e paisagens encontradas durante a viagem.",
        musicas: [
            "Phoner to Arizona",
            "Revolving Doors",
            "Hillbilly Man",
            "Detroit",
            "Shy-town",
            "Little Pink Plastic Bags",
            "The Joplin Spider",
            "The Parish of Space Dust",
            "The Snake in Dallas",
            "Aspen Forest",
            "Bobby in Phoenix",
            "California and the Slipping of the Sun",
            "Seattle Yodel"
        ]
    },
    {
        nome: "Humanz",
        informacoes: "Quinto álbum de estúdio - 2017",
        descricao: "Após um longo período sem lançar um álbum de estúdio, Gorillaz retorna com Humanz, um disco marcado por uma atmosfera de festa, tensão e incerteza diante de um futuro político e social turbulento. Com forte presença de hip-hop, R&B, dance music e música eletrônica, o trabalho reúne uma extensa lista de convidados, incluindo Grace Jones, De La Soul, Vince Staples e Pusha T.",
        musicas: [
            "Intro: I Switched My Robot Off",
            "Ascension",
            "Strobelite",
            "Saturnz Barz",
            "Momentz",
            "Interlude: The Non-Conformist Oath",
            "Submission",
            "Charger",
            "Interlude: Elevator Going Up",
            "Andromeda",
            "Busted and Blue",
            "Interlude: Talk Radio",
            "Carnival",
            "Let Me Out",
            "Interlude: Penthouse",
            "Sex Murder Party",
            "She's My Collar",
            "Interlude: The Elephant",
            "Hallelujah Money",
            "We Got the Power"
        ]
    },
    {
        nome: "The Now Now",
        informacoes: "Sexto álbum de estúdio - 2018",
        descricao: "Com uma sonoridade mais leve e introspectiva, The Now Now representa uma mudança em relação à produção colaborativa de Humanz. O álbum apresenta músicas mais melódicas, com influências de synth-pop, new wave e indie pop, concentrando-se principalmente nos vocais de 2-D. Entre seus destaques estão Humility, Tranz e Souk Eye. Durante esse período, Ace assume temporariamente o lugar de Murdoc como baixista.",
        musicas: [
            "Humility",
            "Tranz",
            "Hollywood",
            "Kansas",
            "Sorcererz",
            "Idaho",
            "Lake Zurich",
            "Magic City",
            "Fire Flies",
            "One Percent",
            "Souk Eye"
        ]
    },
    {
        nome: "Song Machine",
        informacoes: "Projeto Song Machine - 2020",
        descricao: "Desenvolvido como uma série de lançamentos episódicos, Song Machine reúne músicas acompanhadas de videoclipes e participações de artistas de diferentes estilos e gerações. O projeto explora uma grande diversidade sonora, passando pelo pop, hip-hop, rock e música eletrônica. Entre os convidados estão Robert Smith, Elton John, Beck, St. Vincent e 6LACK. O álbum transforma a colaboração musical em parte central de seu formato.",
        musicas: [
            "Strange Timez",
            "The Valley of The Pagans",
            "The Lost Chord",
            "Pac-Man",
            "Chalk Tablet owers",
            "The Pink Panthom",
            "Aries",
            "Friday 13th",
            "Dead Butterflies",
            "Désolé",
            "Momentary Bliss",
            "Opium",
            "Simplicity",
            "Severed Headed",
            "With Love To An Ex",
            "MLS",
            "How Far?"
        ]
    },
    {
        nome: "Cracker Island",
        informacoes: "Álbum de estúdio - 2023",
        descricao: "Com uma sonoridade mais polida e influências de synth-pop, funk, disco e música eletrônica, Cracker Island apresenta uma nova fase da banda, marcada por uma atmosfera colorida e aparentemente otimista. Seu universo conceitual envolve um culto criado por Murdoc e a busca por uma espécie de iluminação espiritual. O álbum conta com participações de Thundercat, Tame Impala, Stevie Nicks, Bad Bunny e outros artistas.",
        musicas: [
            "Cracker Island",
            "Oil",
            "The Tired Influencer",
            "Silent Running",
            "New Gold",
            "Baby Queen",
            "Tarantula",
            "Tormenta",
            "Skinny Ape",
            "Possession Island"
        ]
    },
    {
        nome: "The Mountain",
        informacoes: "Álbum de estúdio",
        descricao: "O nono álbum de estúdio do Gorillaz explora temas como morte, luto, transformação e espiritualidade. Inspirado pelas viagens de Damon Albarn e Jamie Hewlett pela Índia, o disco incorpora instrumentos tradicionais indianos e reúne colaboradores de diferentes países e gerações. Entre as participações estão Anoushka Shankar, Johnny Marr, Trueno, Black Thought e Sparks, além de gravações de artistas já falecidos que colaboraram com a banda.",
        musicas: [
            "The Mountain",
            "The Moon Cave",
            "The Happy Dictator",
            "The Hardest Thing",
            "Orange County",
            "The God of Lying",
            "The Empty Dream Machine",
            "The Manifesto",
            "The Plastic Guru",
            "Delirium",
            "Damascus",
            "The Shadowy Light",
            "Casablanca",
            "The Sweet Prince",
            "The Sad God"
        ]
    }
];

let atual = 0;

function atualizarCarrossel() {
    const total = albuns.length;
    if (!total) return;

    const esquerda = (atual - 1 + total) % total;
    const direita = (atual + 1) % total;

    albuns.forEach((album, indice) => {
        album.className = "album";

        if (indice === atual) {
            album.classList.add("centro");
        } else if (indice === esquerda) {
            album.classList.add("esquerda");
        } else if (indice === direita) {
            album.classList.add("direita");
        }
    });

    const albumAtual = dadosAlbuns[atual];
    if (albumAtual) {
        titulo.textContent = albumAtual.nome;
        informacoes.textContent = albumAtual.informacoes;
        descricao.textContent = albumAtual.descricao;

        musicas.innerHTML = "";
        albumAtual.musicas.forEach((musica) => {
            const item = document.createElement("li");
            item.textContent = musica;
            musicas.appendChild(item);
        });
    }
}

proximo.addEventListener("click", () => {
    atual = (atual + 1) % albuns.length;
    atualizarCarrossel();
});

anterior.addEventListener("click", () => {
    atual = (atual - 1 + albuns.length) % albuns.length;
    atualizarCarrossel();
});

atualizarCarrossel();