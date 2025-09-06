import Grimpan from './grimpan.js';

console.log(
  Grimpan.getInstance(document.querySelector('#canvas1')) ===
    Grimpan.getInstance(document.querySelector('#canvas1'))
); // true
console.log(
  Grimpan.getInstance(document.querySelector('#canvas1')) ===
    Grimpan.getInstance(document.querySelector('#canvas2'))
); // false
