function tomarPedido(): Promise<string> {
  return new Promise(r => setTimeout(() => r("Pedido recibido"), 1000))
}

function prepararPedido(): Promise<string> {
  return new Promise((r, j) => {
    setTimeout(() => {
      Math.random() > 0.3 ? r("Pedido en preparación") : j("Error al preparar el pedido")
    }, 2000)
  })
}

function entregarPedido(): Promise<string> {
  return new Promise(r => setTimeout(() => r("Pedido entregado al cliente"), 1500))
}

async function procesarPedido(): Promise<void> {
  try {
    console.log("Inicio del proceso")
    console.log(await tomarPedido())
    console.log(await prepararPedido())
    console.log(await entregarPedido())
    console.log("Fin del proceso")
  } catch (e) {
    console.log("Error:", e)
  }
}

procesarPedido()