// Artes de rua da cidade, tiradas da lista "Arte Urbana CDO" do Google Maps.
// O mapa junta esta lista com as artes aprovadas na planilha.
// pos: [latitude, longitude]. artista, desc, foto, insta e ano são opcionais.
// foto: capa do lugar (pin e lista). galeria: [pasta em assets/artes, quantas fotos] (1.jpg, 2.jpg...).
// mapsQ: nome do lugar no Google Maps. nota: [média, nº de avaliações].
// comentarios: [autor, estrelas, texto], copiados das avaliações do Google Maps.
window.ARTES = [
  {
    nome: "1° Mural Colore Ouros", foto: "assets/artes/1-mural.jpg", artista: "Colore Ouros", end: "Tv. Santos Dumont", pos: [-22.412105, -45.7990686],
    galeria: ["mural-1", 10], mapsQ: "1° Mural COLORE OUROS",
    nota: [5, 10],
    comentarios: [
      ["William Augusto", 5, "Lindo demais o mural. Merece e precisa ser mais valorizado pelos locais."],
      ["Nelise Viana", 5, "Só arteee topp . Mural mais lindo da cidade . Não deixa de conhecer"],
      ["Ana Clara", 5, "Lindo! Mudou a energia do local! Artistas"],
      ["Rubia Baptista", 5, "Demais!! Vale a pena conhecer"],
      ["Ana Flávia Ana", 5, "Muito lindo! Vale a pena ir conhecer 👏🏻👏🏻👏🏻"],
      ["escola josé olimpio municipal", 5, "Ficou perfeito"],
      ["Madson", 5, "Ficou muito bom."],
      ["Elizeu Loureiro", 5, "Impactante"],
    ],
  },
  {
    nome: "Mural Colore Ouros · Cazuá", foto: "assets/artes/cazua.jpg", artista: "Colore Ouros", end: "R. Maestro Orlando Alves Corrêa", pos: [-22.4137389, -45.7951813],
    galeria: ["cazua", 16], mapsQ: "Mural Colore Ouros - Cazuá",
    nota: [5, 7],
    comentarios: [
      ["Alex G. dos Santos", 5, "Uma rua que tem muitas artes de muitos artistas, locais, regionais e uma artista internacional. Vale muito a pena conferir, tirar sua foto e se deslumbrar com toda essa maravilha."],
      ["William Augusto", 5, "Mural de extrema relevância e expressão. Artistas incríveis deixando a parede mais linda com suas artes."],
      ["Nelise Viana", 5, "Cazua um lugar muito importante, muito rido em cultura . O mural só veio pra acrescentar. Muito lindoo"],
      ["Dana Herrschaft", 5, "Uma cidade incrível que celebra a arte, o esporte e a cultura."],
    ],
  },
  {
    nome: "Mural Colore Ouros · Revira Raízes", foto: "assets/artes/revira.jpg", artista: "Colore Ouros", end: "R. José Rosa Filho, 185 · BNH", pos: [-22.4056219, -45.7879877],
    galeria: ["revira", 5], mapsQ: "Mural COLOREOUROS - REVIRA RAÍZES",
    nota: [5, 1],
    comentarios: [
      ["Elizeu Loureiro", 5, "Coisa linda 😍"],
    ],
  },
  {
    nome: "Mural da Arqueologia", foto: "assets/artes/arqueologia.jpg", end: "Av. Cel. Domingos Rosa", pos: [-22.4139969, -45.7926997],
    galeria: ["arqueologia", 7], mapsQ: "Mural da Arqueologia",
    nota: [5, 1],
  },
  {
    nome: "Mural da Rodoviária", foto: "assets/artes/rodoviaria.jpg", end: "Rodoviária de Conceição dos Ouros", pos: [-22.4147179, -45.7986365],
    galeria: ["rodoviaria", 1], mapsQ: "Mural - Rodoviária",
    nota: [5, 1],
    comentarios: [
      ["William Augusto", 5, "Deveria se tornar uma galeria de arte, já que como rodoviária falha miseravelmente"],
    ],
  },
  {
    nome: "Galeria de Arte Africana", foto: "assets/artes/africana.jpg", pos: [-22.4069949, -45.8005423],
    galeria: ["africana", 11], mapsQ: "Galeria de Arte Africana",
    nota: [5, 6],
    comentarios: [
      ["William Augusto", 5, "Artes representativas de suma importância pra sociedade conhecer um pouco mais sobre a cultura dos povos africanos."],
      ["Ana Clara", 5, "Simplesmente impactante! Adorei visitar o local"],
      ["Nelise Viana", 5, "Lugar vale a pena conhecer . Muita artes bonita e um lugar tranquilo ."],
      ["Adriane Ferreira", 5, "Local de importância relevância cultural e artística da cidade."],
    ],
  },
  {
    nome: "Galeria de Arte Indígena", foto: "assets/artes/indigena.jpg", pos: [-22.4232225, -45.7938013],
    galeria: ["indigena", 10], mapsQ: "Galeria de Arte Indígena",
    nota: [4.9, 8],
    comentarios: [
      ["Paulo Araujo de Almeida", 4, "A cidade de Ouros foi edificada sobre um antigo aldeamento indígena. No decorrer dos séculos o poder instituído e religioso, foi tentando apagar a cultura ancestral, indígena, africana, cabocla. Esses grafismos fazem parte da atual valorização dos povos formadores. O mural reproduz artisticamente desenhos e grafismos encontrados nos achados arqueológicos do próprio município e de Minas Gerais. Isso tem um valor imenso e o local com sua energia, precisa ser conhecido."],
      ["Ana Clara", 5, "Muito bacana poder vivenciar a história mais de perto, através da arte. Provoca reflexão e honra as raizes"],
      ["Adriane Ferreira", 5, "O espaço é importante para história dos povos originários e está situado em território de muitos achados arqueológicos. Se precisar saber mais consulte Alex (morador bem próximo desse espaço)"],
      ["Nelise Viana", 5, "Trabalho lindo . E muito importante ."],
      ["Valdirene Aparecida", 5, "Muito show esse trabalho !!!!"],
      ["sidney Moraes", 5, "E MUITO LINDA 👍"],
    ],
  },
  {
    nome: "Pista de Skate Nicole Carvalho Mota", foto: "assets/artes/skate.jpg", end: "R. Duque de Caxias", pos: [-22.4145477, -45.7961775],
    galeria: ["skate", 8], mapsQ: "Pista de Skate NICOLE CARVALHO MOTA",
    nota: [5, 4],
    comentarios: [
      ["Alex G. dos Santos", 5, "A Pista de Skate é um dos lugares mais importantes para a cena underground da cidade. Muito além do esporte, o espaço se tornou um ponto de encontro cultural e um verdadeiro palco urbano. Logo após sua inauguração, de 2016 a 2018, a pista recebeu por três anos consecutivos o evento Cultura de Rua. (@culturaderua.cdo), que marcou época e fortaleceu a cultura urbana local.\n\nSkatistas, artistas, músicos e a comunidade se encontravam aqui para viver experiências únicas, celebrar a criatividade e ocupar a cidade de forma positiva. A pista segue sendo um símbolo de resistência, expressão e convivência, essencial para quem valoriza movimento, arte e identidade.\n\nUm lugar que merece reconhecimento e cuidado. Recomendo a visita!"],
      ["Adriane Ferreira", 5, "O local já sediou importantes eventos da Cultura de Rua. O próprio Cultura de Rua e depois o Street Art. Local de imensa diversidade alternativa."],
      ["Nelise Viana", 5, "Pista de sk8 com MT arte de rua . Adorei conhecer"],
      ["Dana Herrschaft", 5, "Saudações da Alemanha"],
    ],
  },
  {
    nome: "Graffiti 035", foto: "assets/artes/graffiti-035.jpg", end: "zona rural de Conceição dos Ouros", pos: [-22.4755614, -45.7817903],
    galeria: ["graffiti-035", 8], mapsQ: "GRAFFITI 035",
    nota: [5, 3],
    comentarios: [
      ["Nelise Viana", 5, "Trabalho muitooo lindooo . Vale a pena conhecer superr"],
      ["Valdirene Aparecida", 5, "Trabalho lindo !!!! Vale a pena ver de perto ."],
    ],
  },
];
