// PUBLICAÇÕES (textos do site)
//
// Para publicar um texto novo, copie o modelo abaixo, cole dentro da lista `posts`
// (separado por vírgula) e preencha. O texto aparece sozinho na página /publicacoes.
//
// Formato do campo `body` (separe os blocos com uma linha em branco):
//   Parágrafo normal
//   ## Subtítulo
//   > Citação em destaque
//   - item de lista (uma linha por item)
//   1. item de lista numerada (uma linha por item)
//
// `date` no formato AAAA-MM-DD. `cover` (opcional): caminho da imagem em public/img,
// ex.: "/img/meu-texto.jpg". `slug` vira o endereço: /publicacoes/<slug> (sem acento nem espaço).

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  cover?: string;
  coverAlt?: string;
  // Ilustração mostrada inteira (sem cortar) no topo do texto e no cartão da lista.
  figure?: { src: string; alt: string; credit?: string; width: number; height: number; bg: string };
  body: string;
};

export const posts: Post[] = [
  {
    slug: "nem-sempre-precisamos-fazer-a-dor-desaparecer",
    title: "Nem sempre precisamos fazer a dor desaparecer",
    excerpt:
      "Uma ilustração em seis etapas e o que ela mostra, sob o olhar da psicologia e da psicanálise, sobre escutar e acolher o próprio sofrimento.",
    date: "2026-12-03",
    category: "Psicanálise",
    figure: {
      src: "/img/nuvem-acolher-dor.webp",
      alt: "Ilustração em seis quadros: uma mulher com a cabeça apoiada nas mãos e uma nuvem de rabiscos azuis que cresce acima dela, até que ela abraça a nuvem.",
      credit: "Ilustração: Cécile Dormeau",
      width: 1242,
      height: 1226,
      bg: "#fedfe3",
    },
    body: `## As seis etapas da imagem sob o olhar da psicologia

1. O surgimento do desconforto: algo começa a incomodar, mas ainda não é plenamente compreendido.
2. A intensificação do sofrimento: a emoção ganha força e começa a se manifestar através das lágrimas.
3. O transbordamento emocional: o sofrimento parece ocupar grande parte do espaço psíquico, tornando-se difícil de administrar.
4. O reconhecimento: a personagem percebe que aquilo que a atormenta também carrega sofrimento. Começa a estabelecer uma relação diferente com sua própria dor.
5. O acolhimento: em vez de combater ou afastar a emoção, ela se aproxima e procura compreendê-la.
6. A integração emocional: a dor não desaparece, mas passa a ser acolhida com afeto, aceitação e autocompaixão.

## Sob o olhar da psicanálise

Podemos compreender essa ilustração como uma metáfora da transformação da angústia em uma experiência psíquica que pode ser reconhecida, simbolizada e elaborada.

Na perspectiva de Winnicott, podemos associá-la à experiência de sustentação emocional (holding) e ao desenvolvimento da capacidade de acolher a própria vulnerabilidade.

Já na perspectiva de Bion, a nuvem poderia representar experiências emocionais ainda não metabolizadas psiquicamente, que, por meio da continência e da função alfa, podem ser transformadas em conteúdos passíveis de serem pensados.

O detalhe mais significativo é que, ao final, a nuvem não desaparece. O que se transforma é a relação da personagem com seu sofrimento.

> Nem sempre precisamos fazer a dor desaparecer. Às vezes, precisamos aprender a escutá-la.

Aquilo que nos angustia também faz parte da nossa história e necessita de compreensão, cuidado e acolhimento.

Quando deixamos de lutar contra o que sentimos e começamos a compreender nossas emoções, abrimos espaço para a elaboração psíquica.

A saúde emocional não consiste na ausência de sofrimento, mas na possibilidade de senti-lo, compreendê-lo e integrá-lo sem sermos inteiramente dominados por ele.

A psicoterapia não busca eliminar todas as nossas nuvens, mas nos ajudar a compreender o que elas carregam e a construir uma relação mais amorosa com nós mesmos.`,
  },
  // {
  //   slug: "como-lidar-com-a-ansiedade",
  //   title: "Como lidar com a ansiedade no dia a dia",
  //   excerpt: "Uma breve reflexão sobre o que a ansiedade tenta nos dizer.",
  //   date: "2026-11-01",
  //   category: "Ansiedade",
  //   cover: "/img/gisela-leitura.jpg",
  //   coverAlt: "Gisela lendo na poltrona do consultório",
  //   body: `Primeiro parágrafo do texto.
  //
  // ## Um subtítulo
  //
  // Segundo parágrafo do texto.
  //
  // > Uma frase em destaque.
  //
  // - Primeiro item
  // - Segundo item`,
  // },
];
