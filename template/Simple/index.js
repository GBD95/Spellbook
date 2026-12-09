/** @type {HTMLCanvasElement} */
const canvas = document.querySelector('#canvas')

/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext('2d');

canvas.width = self.innerWidth
canvas.height = self.innerHeight