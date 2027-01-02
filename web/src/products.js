/**
 * Created by 11Hopem
 */
const HANGER = '<path d="M60 20v-4a5.500 5.500 0 1 1 5.500-5.500" fill="none" stroke="#2b2147" stroke-width="3"/><path d="M60 17 84 30H36Z" fill="#2b2147"/>';

const DRAWINGS = {
  coat: `${HANGER}<path d="M47 25 27 34Q22 36 21 41L8 104l15 5 12-44v77h50V65l12 44 15-5L99 41q-1-5-6-7L73 25 60 40Z" fill="#b9b3d0"/><path d="M47 25 40 46l20 36 20-36-7-21-13 15Z" fill="#6f6695"/><path d="M35 86h50v9H35ZM59 82h2v60h-2ZM41 106h12v4H41ZM67 106h12v4H67Z" fill="#6f6695"/>`,
  boot: '<path d="M36 34h35v52c0 13 29 13 34 33v9H36Z" fill="#b9b3d0"/><path d="M47 48h15l-4 36h-7ZM36 34V23h7v11Z" fill="#6f6695"/><path d="M33 128h74v9H52v-3h-6v6H33Z" fill="#2b2147"/>',
  jacket: `${HANGER}<path d="M47 25 25 34q-5 2-6 7L9 104l16 4 10-41v55h50V67l10 41 16-4-10-63q-1-5-6-7L73 25 60 40Z" fill="#b9b3d0"/><path d="M47 25 39 48l10 3-5 6 16 29 16-29-5-6 10-3-8-23-13 15Z" fill="#6f6695"/><path d="M46 92h5v5h-5ZM69 92h5v5h-5ZM46 106h5v5h-5ZM69 106h5v5h-5Z" fill="#2b2147"/>`,
  dress: `${HANGER}<path d="M45 27h4v16h-4ZM71 27h4v16h-4Z" fill="#6f6695"/><path d="M42 42q18 12 36 0l3 36 24 64H15l24-64Z" fill="#b9b3d0"/><path d="M39 76h42l3 8H36ZM50 84h3l-9 58h-3ZM67 84h3l9 58h-3Z" fill="#6f6695"/>`,
  sneaker: '<path d="M10 114V82q0-5 5-4 10 3 19-2 7-4 11-9l40 26q4 2 11 3 14 2 14 18Z" fill="#b9b3d0"/><path d="M10 114V82q0-5 5-4 8 2 15 0v36Z" fill="#6f6695"/><path d="m50 82 7-9 3 2-7 9ZM59 88l7-9 3 2-7 9ZM68 94l7-9 3 2-7 9Z" fill="#2b2147"/><path d="M8 112h104v8q0 8-8 8H14q-6 0-6-6Z" fill="#2b2147"/>'
};

export const draw = (id) => `<svg class="piece" viewBox="0 0 120 150" aria-hidden="true">${DRAWINGS[id]}</svg>`;

// The id is also the key of the name in src/i18n.js, unit the key of the size label.
export const PRODUCTS = [
  { id: 'coat', price: 3450, limit: 3, unit: 'sizeCloth', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 'boot', price: 2490, limit: 2, unit: 'sizeShoe', sizes: ['40', '41', '42', '43'] },
  { id: 'jacket', price: 4890, limit: 2, unit: 'sizeCloth', sizes: ['48', '50', '52'] },
  { id: 'dress', price: 2890, limit: 3, unit: 'sizeCloth', sizes: ['36', '38', '40'] },
  { id: 'sneaker', price: 1850, limit: 2, unit: 'sizeShoe', sizes: ['39', '40', '41', '42'] }
];
