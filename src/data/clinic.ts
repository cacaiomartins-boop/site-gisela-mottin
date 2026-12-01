// Todos os textos, links e imagens do site ficam aqui.
// Para editar o site, mexa só neste arquivo.

const whatsapp = "5551992390595";
const whatsappMessage =
  "Olá, Gisela! Vim pelo seu site e gostaria de agendar uma consulta.";

const address = {
  street: "Av. Independência, 1183",
  complement: "Sala 810",
  neighborhood: "Independência",
  city: "Porto Alegre",
  state: "RS",
  zip: "90035-077",
};

// Estacionamento (segundo endereço)
const parking = {
  street: "Rua Ramiro Barcelos, 1201",
  city: "Porto Alegre",
  state: "RS",
};

const mapQuery = `${address.street}, ${address.neighborhood}, ${address.city} - ${address.state}, ${address.zip}`;

export const clinic = {
  name: "Gisela Mottin",
  tagline: "Psicoterapia e Neuropsicologia",
  crp: "CRP 07/22083",
  whatsapp,
  whatsappDisplay: "(51) 99239-0595",
  whatsappLink: `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage)}`,
  instagram: "https://instagram.com/psicogimottin",
  instagramHandle: "@psicogimottin",
  facebook: "https://facebook.com/psicogimottin",
  doctoralia:
    "https://www.doctoralia.com.br/gisela-mottin/psicologo-psicanalista/porto-alegre",
  address,
  parking,
  parkingMapLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${parking.street}, ${parking.city} - ${parking.state}`)}`,
  pricing: "Valores a combinar com a profissional",
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`,
  mapLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`,
};

export const nav = [
  { label: "Sobre", href: "/#sobre" },
  { label: "Atuação", href: "/#atuacao" },
  { label: "Terapia de Casal", href: "/#terapia-de-casal" },
  { label: "Neuropsicologia", href: "/#neuropsicologia" },
  { label: "Consultório", href: "/#consultorio" },
  { label: "Publicações", href: "/publicacoes" },
  { label: "Contato", href: "/#contato" },
];

export const publications = {
  eyebrow: "Publicações",
  title: "Textos sobre mente, emoção e cuidado",
  titleAccent: "emoção e cuidado",
  intro:
    "Reflexões da Gisela sobre psicanálise, neuropsicologia e saúde emocional, escritas em linguagem simples para quem quer entender melhor a si mesmo.",
  emptyEyebrow: "Em breve",
  emptyTitle: "Os primeiros textos estão a caminho",
  emptyText:
    "Este espaço vai reunir artigos e reflexões sobre os temas que acompanham o dia a dia da clínica. Enquanto isso, você pode conhecer o trabalho ou falar diretamente com a Gisela.",
  allLabel: "Todos",
  readMore: "Ler texto",
  back: "Todas as publicações",
  notFoundTitle: "Texto não encontrado",
  notFoundText: "Esse texto pode ter sido removido ou o endereço está incorreto.",
  authorNote: "Psicóloga, com ênfase em psicanálise e Avaliação Neuropsicológica",
  authorImage: "/img/gisela-poltrona.webp",
  ctaTitle: "Quer conversar sobre isso?",
  ctaText: "Agende uma consulta e conte com um espaço de escuta e acolhimento.",
};

export const hero = {
  eyebrow: "Psicologia · Psicanálise · Neuropsicologia",
  title: "Uma escuta sem julgamento para",
  titleAccent: "cuidar de você",
  text: "Psicoterapia individual e avaliação neuropsicológica em Porto Alegre, com acolhimento, ética e profundidade, presencialmente ou online.",
  image: "/img/gisela-mesa.webp",
  imageSmall: "/img/gisela-mesa-640.webp",
  chips: ["Adolescentes, adultos e idosos", "Presencial e online", clinic.crp],
};

export const about = {
  eyebrow: "Sobre",
  title: "Psicóloga, com ênfase em psicanálise e Avaliação Neuropsicológica",
  paragraphs: [
    "Gisela Mottin é psicóloga em Porto Alegre, com ênfase em psicanálise. Acredita na escuta sem julgamento como ponto de partida para que cada pessoa possa compreender o que sente e reencontrar o próprio caminho.",
    "Atende adolescentes, adultos e idosos em psicoterapia individual, acompanhando temas como ansiedade, depressão, luto, crises existenciais e dificuldades nos relacionamentos.",
    "Com formação em neuropsicologia e neurociências, também realiza avaliações e reabilitação cognitiva, unindo a sensibilidade da clínica psicanalítica ao rigor da avaliação.",
  ],
  image: "/img/gisela-poltrona.webp",
  stats: [
    { value: "+10", label: "anos de clínica psicanalítica" },
    { value: "12+", label: "atendimento a partir dos 12 anos" },
    { value: "2", label: "modalidades: presencial e online" },
  ],
};

export const education = {
  title: "Formação e trajetória",
  items: [
    { title: "Psicologia", place: "Centro Universitário Metodista de Porto Alegre" },
    { title: "Formação em Psicanálise", place: "Instituto Wilfred Bion" },
    { title: "Especialização em Neuropsicologia", place: "IPOG" },
    { title: "Pós-graduação em Neurociências do Pensamento", place: "PUCRS" },
    { title: "Especialização em Psicologia Hospitalar", place: "Instituto de Cardiologia de Porto Alegre" },
    { title: "Fundamentos de Coordenação de Grupos", place: "Instituto Pichon-Rivière" },
    { title: "Especialização em Terapia de Casais", place: "" },
  ],
  experience: [
    "Mais de 10 anos de atendimento clínico no Instituto Wilfred Bion de Psicanálise",
    "Consultório particular em Porto Alegre",
    "Fundação de Atendimento a Deficiência Múltipla (FADEM)",
    "Avaliação neuropsicológica de crianças, adolescentes, adultos e idosos",
  ],
};

export const services = {
  eyebrow: "Atuação",
  title: "Como posso te acompanhar",
  intro:
    "Cada processo é único. Na primeira conversa entendemos juntos a sua demanda e qual caminho faz mais sentido.",
  items: [
    {
      icon: "chat",
      title: "Psicoterapia Psicanalítica",
      text: "Um espaço de escuta individual, acolhedor e sigiloso, dedicado à compreensão de sentimentos, conflitos e padrões que se repetem ao longo da vida. O processo terapêutico favorece o autoconhecimento e a construção de novas formas de lidar consigo, com os relacionamentos e com as diferentes experiências da vida.",
    },
    {
      icon: "heart",
      title: "Terapia de Casal",
      text: "Um espaço de escuta e diálogo para que o casal possa compreender melhor sua dinâmica, reconhecer dificuldades e rever padrões de relacionamento. O trabalho terapêutico busca favorecer uma comunicação mais clara, a elaboração de conflitos e a construção de novas possibilidades para a relação.",
      href: "/#terapia-de-casal",
    },
    {
      icon: "leaf",
      title: "Luto e Perdas",
      text: "Acolhimento psicológico para pessoas que estão vivenciando diferentes formas de perda, como a morte de alguém significativo, o término de uma relação, mudanças importantes, perdas profissionais ou a interrupção de projetos de vida. O acompanhamento respeita a singularidade e o tempo de cada pessoa, oferecendo um espaço seguro para a elaboração dessa experiência.",
    },
    {
      icon: "brain",
      title: "Avaliação neuropsicológica",
      text: "Investigação de memória, atenção e outras funções cognitivas, com hipótese diagnóstica e plano de tratamento para todas as idades.",
    },
    {
      icon: "clipboard",
      title: "Avaliação psicológica",
      text: "Processo estruturado, com instrumentos e entrevistas, para compreender aspectos emocionais e de personalidade.",
    },
    {
      icon: "spark",
      title: "Reabilitação e estimulação cognitiva",
      text: "Exercícios individuais ou em grupo para manter e recuperar funções cognitivas, inclusive após traumas ou em quadros demenciais.",
    },
  ],
  topicsTitle: "Queixas e temas que acolho",
  topics: [
    "Ansiedade",
    "Depressão",
    "Estresse",
    "Crise existencial",
    "Luto",
    "Transtorno de pânico",
    "Conflitos de relacionamento",
    "Alterações de humor",
    "Angústia e medo",
    "Sintomas psicossomáticos",
    "Problemas de memória",
    "Bullying",
    "Dependência tecnológica",
  ],
};

export const couple = {
  eyebrow: "Terapia de Casal",
  title: "Compreender o vínculo para cuidar da relação",
  intro: [
    "A terapia de casal trabalha a dinâmica do relacionamento, buscando compreender os conflitos, as necessidades emocionais de cada parceiro e os padrões de comportamento que interferem na qualidade do vínculo afetivo.",
    "É um espaço de escuta, reflexão e elaboração, no qual ambos podem expressar seus sentimentos, angústias, expectativas e insatisfações, sem julgamentos.",
  ],
  topicsTitle: "O que é trabalhado na terapia de casal?",
  topics: [
    { title: "Comunicação", text: "desenvolver uma comunicação mais clara, respeitosa e empática." },
    { title: "Resolução de conflitos", text: "compreender as origens das discussões recorrentes e construir novas formas de lidar com as divergências." },
    { title: "Vínculo afetivo", text: "fortalecer a conexão emocional, o companheirismo e a intimidade." },
    { title: "Confiança", text: "trabalhar questões relacionadas ao ciúme, à insegurança, à infidelidade e à quebra de confiança." },
    { title: "Individualidade", text: "respeitar as necessidades, os desejos e os limites de cada parceiro." },
    { title: "Sexualidade", text: "compreender dificuldades relacionadas ao desejo, à intimidade e à satisfação sexual." },
    { title: "Expectativas e projetos de vida", text: "alinhar expectativas, responsabilidades e planos para o futuro." },
    { title: "Histórias familiares", text: "compreender como as experiências da infância e os modelos de relacionamento familiares influenciam a relação atual." },
    { title: "Padrões inconscientes", text: "identificar repetições, projeções, mecanismos de defesa e conflitos emocionais que se manifestam na relação." },
    { title: "Crises e transições", text: "auxiliar o casal a atravessar mudanças, perdas, dificuldades financeiras, parentalidade, envelhecimento e outras etapas da vida." },
  ],
  deep: [
    "A terapia de casal não se limita à resolução dos conflitos manifestos, mas busca compreender os aspectos inconscientes que sustentam a dinâmica conjugal. Investiga o significado que cada parceiro atribui ao outro, as expectativas depositadas na relação e as experiências emocionais anteriores que repercutem no vínculo atual.",
    "O trabalho terapêutico favorece a diferenciação entre aquilo que pertence à história individual de cada parceiro e aquilo que é construído na relação.",
    "O objetivo da terapia de casal não é determinar quem está certo ou errado, tampouco manter o casal unido a qualquer custo, mas promover uma relação mais consciente, saudável e satisfatória, possibilitando escolhas mais maduras e respeitosas, seja pela continuidade do relacionamento ou pela elaboração de uma separação.",
  ],
  preventive:
    "A terapia de casal também pode ser preventiva, não sendo necessário esperar que o relacionamento esteja em crise para buscar acompanhamento psicológico.",
  cta: "Agendar uma conversa",
};

export const neuro = {
  eyebrow: "Neuropsicologia",
  title: "Entender como a mente funciona para cuidar melhor",
  text: "A avaliação neuropsicológica investiga memória, atenção, linguagem e funções executivas. É indicada em dúvidas sobre TDAH, TEA, queixas de memória, acompanhamento de idosos e após eventos como traumas.",
  bullets: [
    "Hipótese diagnóstica e plano de tratamento",
    "Crianças, adolescentes, adultos e idosos",
    "Reabilitação neuropsicológica e estimulação cognitiva",
    "Devolutiva clara, em linguagem acessível",
  ],
  image: "/img/gisela-avaliacao.webp",
};

export const howItWorks = {
  eyebrow: "Como funciona",
  title: "Do primeiro contato ao acompanhamento",
  steps: [
    {
      title: "Primeiro contato",
      text: "Você escreve pelo WhatsApp, conta brevemente o que procura e combinamos o melhor horário.",
    },
    {
      title: "Primeira consulta",
      text: "Uma conversa de acolhimento para entender sua história, suas dúvidas e definir o caminho do cuidado.",
    },
    {
      title: "Acompanhamento",
      text: "Sessões regulares, presenciais no consultório ou online por vídeo, com sigilo e respeito ao seu ritmo.",
    },
  ],
};

export const video = {
  eyebrow: "Conheça a Gisela",
  title: "Um convite para conversarmos",
  text: "Assista a uma breve apresentação sobre o trabalho e a forma de atendimento.",
  src: "/video/apresentacao.mp4",
  poster: "/video/poster.jpg",
};

export const gallery = {
  eyebrow: "Consultório",
  title: "Um ambiente pensado para você se sentir à vontade",
  text: "Acolhedor, silencioso e com a identidade de cuidado que a logo representa.",
  items: [
    { src: "/img/placa-logo.webp", width: 710, height: 970, alt: "Logo Gisela Mottin Psicoterapia iluminada em painel de madeira", span: "md:row-span-2" },
    { src: "/img/sala-1.webp", width: 1280, height: 960, alt: "Sala de atendimento com poltrona, sofá e quadros de árvores", span: "" },
    { src: "/img/placa-planta.webp", width: 576, height: 1024, alt: "Recepção do consultório com a logo e uma planta", span: "md:row-span-2" },
    { src: "/img/sala-2.webp", width: 1280, height: 960, alt: "Sala de atendimento com sofá e mesa lateral", span: "" },
    { src: "/img/gisela-placa.webp", width: 1280, height: 960, alt: "Gisela ao lado da logo do consultório", span: "col-span-2" },
    { src: "/img/gisela-leitura.webp", width: 960, height: 1280, alt: "Gisela lendo na poltrona do consultório", span: "col-span-2 lg:col-span-1" },
  ],
};

export const contact = {
  eyebrow: "Contato",
  title: "Vamos conversar?",
  text: "Agende sua consulta pelo WhatsApp. Atendo presencialmente em Porto Alegre e online para todo o Brasil.",
};
