// Todo o conteúdo do site em um lugar só.
// Contato: o site antigo leva o botão "Fale Conosco" para o WhatsApp e o "Contato" para bio.site/acceptbar.
// Troque WHATSAPP_URL pelo link wa.me/55DDDNUMERO quando tiver o número.
export const WHATSAPP_NUMBER = '' // ex.: '5573999999999'
export const FORM_ENDPOINT = '' // ex.: URL do Formspree; vazio = o formulário abre o WhatsApp com a mensagem pronta
export const WHATSAPP_URL = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : 'https://bio.site/acceptbar'
export const INSTAGRAM_URL = 'https://www.instagram.com/acceptbar'

export const nav = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Contato', href: '#contato' },
]

export const stats = [
  { value: 800, prefix: '+', label: 'sonhos realizados', sub: 'em toda a Bahia', img: '/img/abraco.webp', pos: '50% 35%' },
  { value: 80, prefix: '+', suffix: ' mil', label: 'convidados atendidos', sub: 'sem fila, do início ao fim', img: '/img/noivos.webp', pos: '50% 45%' },
  { value: 6, prefix: '+', label: 'anos de atuação', sub: 'realizando sonhos', img: '/img/equipe.webp', pos: '50% 50%' },
]

export const values = ['Confiança', 'Alegria', 'Operacionalidade', 'Excelência']

export const method = [
  { n: '01', t: 'Escuta ativa', d: 'Ouvimos com atenção o que cada cliente sonha para o seu evento.' },
  { n: '02', t: 'Planejamento personalizado', d: 'Cada evento é planejado do zero, com menu e atendimento sob medida.' },
  { n: '03', t: 'Estrutura operacional', d: 'Uma operação preparada para servir todos os convidados sem filas.' },
  { n: '04', t: 'Time escolhido por valores', d: 'Selecionamos a equipe pelos valores e depois damos treinamento técnico.' },
]

export const senses = [
  { n: '01', t: 'Visão', d: 'Bares que viram cenário: madeira, flores e taças que enfeitam a festa.', img: '/img/bar-tenda.webp' },
  { n: '02', t: 'Olfato', d: 'Ervas, frutas e especiarias da Bahia que chegam antes do primeiro gole.', img: '/img/coupe.webp' },
  { n: '03', t: 'Paladar', d: 'Sabores regionais em drinks autorais e clássicos, servidos até em frutas.', img: '/img/cacau.webp' },
  { n: '04', t: 'Tato', d: 'Taças, cuias, cocos e cerâmica: cada drink tem um toque diferente.', img: '/img/coco.webp' },
  { n: '05', t: 'Audição', d: 'O barulho do shaker, o brinde e a pista cheia. A festa também tem trilha sonora.', img: '/img/danca.webp' },
]

export const services = [
  { t: 'Open Bar', d: 'Bar de drinks autorais e clássicos, com atendimento ágil e menu personalizado para cada evento.', img: '/img/bar-madeira.webp' },
  { t: 'Whisky Bar', d: 'Experiência voltada a apreciadores de whisky, com rótulos premium e apresentação personalizada.', img: '/img/coupe.webp' },
  { t: 'Drinks Personalizados', d: 'Drinks exclusivos criados para refletir a história do cliente.', img: '/img/splash-roxo.webp' },
  { t: 'Welcome Drinks', d: 'Caipi servida na própria fruta, oferecida após a cerimônia, com sabores regionais da Bahia.', img: '/img/cacau.webp' },
  { t: 'Mesa de Sangrias', d: 'Recepção antes da cerimônia, com combinações de vinhos europeus servidas em copinhos de cerâmica.', img: '/img/mesa.webp' },
  { t: 'Torre da Prosperidade', d: 'Torre de taças montada para a chegada dos noivos, marcando o início da comemoração.', img: '/img/torre.webp' },
]

export const gallery = [
  '/img/equipe.webp', '/img/noivos.webp', '/img/mesa.webp', '/img/danca.webp', '/img/bar-tenda.webp',
  '/img/noiva.webp', '/img/coco.webp', '/img/abraco.webp', '/img/cacau.webp', '/img/caipi.webp', '/img/bar-madeira.webp', '/img/coupe.webp',
]

// ATENÇÃO: textos resumidos a partir do site atual. Substituir pelos depoimentos originais, palavra por palavra.
export const testimonials = [
  {
    who: 'Thais e Leo',
    ctx: 'Casamento',
    text: 'Nosso casamento foi lindo e não teve fila no bar. Os convidados já eram reconhecidos pelos drinks! Queremos repetir em São Paulo.',
  },
  {
    who: 'Carla',
    ctx: 'Noiva',
    text: 'Os convidados ficaram encantados com os drinks. A equipe foi profissional e dedicada, e a experiência superou as nossas expectativas.',
  },
]
