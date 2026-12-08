import negra from '../assets/bottles/bottle-negra.webp';
import morada from '../assets/bottles/bottle-morada.webp';
import verde from '../assets/bottles/bottle-verde.webp';
import naranja from '../assets/bottles/bottle-naranja.webp';

export const bottles = { negra, morada, verde, naranja };

// Las 4 piezas pintadas a mano de la colección.
export const pieces = [
  {
    k: 'negra',
    img: negra,
    nameLines: ['Noche', 'Mandala'],
    name: 'Noche Mandala',
    no: 'I / IV',
    script: 'Negro obsidiana',
    prose:
      'Un mandala de puntos que sube por el cuello como chispas. La única con etiqueta de papel: la pieza de archivo de la casa.',
    specs: [
      ['Agave', 'Espadín reposado'],
      ['Alc.', '45% vol.'],
      ['Edición', '40 piezas'],
      ['Caja', 'Encino natural'],
    ],
    price: '$3,400',
    // lineup
    sub: 'Espadín reposado',
  },
  {
    k: 'morada',
    img: morada,
    nameLines: ['Guaca', 'mayo'],
    name: 'Guacamayo',
    no: 'II / IV',
    script: 'Morado místico',
    prose:
      'Un guacamayo rojo sobre lavanda punteada, coronado por el sol de la casa. La más pedida y la de más horas de pincel.',
    specs: [
      ['Agave', 'Tobalá silvestre'],
      ['Alc.', '48% vol.'],
      ['Edición', '30 piezas'],
      ['Caja', 'Pino teñido, morado'],
    ],
    price: '$4,200',
    sub: 'Tobalá silvestre',
  },
  {
    k: 'verde',
    img: verde,
    nameLines: ['Río', 'Serpiente'],
    name: 'Río Serpiente',
    no: 'III / IV',
    script: 'Verde agave y grana',
    prose:
      'Corrientes rojas, magenta y turquesa alrededor de la firma de la casa. Pincel ancho, sin puntos, como los ríos en los códices.',
    specs: [
      ['Agave', 'Ensamble Espadín · Tobalá'],
      ['Alc.', '46% vol.'],
      ['Edición', '50 piezas'],
      ['Caja', 'Pino teñido, verde'],
    ],
    price: '$3,200',
    sub: 'Ensamble',
  },
  {
    k: 'naranja',
    img: naranja,
    nameLines: ['Sol', 'Coral'],
    name: 'Sol Coral',
    no: 'IV / IV',
    script: 'Naranja arcilla, en su caja',
    prose:
      'Un sol en el cuello y un arrecife de corales sobre barro naranja. Viaja en caja de pino teñida del mismo color.',
    specs: [
      ['Agave', 'Espadín joven'],
      ['Alc.', '47% vol.'],
      ['Edición', '60 piezas'],
      ['Caja', 'Pino teñido, arcilla'],
    ],
    price: '$2,900',
    sub: 'Espadín joven, en caja',
  },
];
