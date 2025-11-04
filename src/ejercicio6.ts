function descargarArchivo(n: string, t: number): Promise<string> {
  return new Promise(r => setTimeout(() => r(`${n} descargado`), t))
}

const d1 = descargarArchivo("Archivo1", 3000)
const d2 = descargarArchivo("Archivo2", 5000)
const d3 = descargarArchivo("Archivo3", 2000)

Promise.race([d1, d2, d3]).then(m => console.log(m))
Promise.all([d1, d2, d3]).then(() => console.log("Todas las descargas completadas"))