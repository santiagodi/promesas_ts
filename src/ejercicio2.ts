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

tomarPedido()
  .then(m => {
    console.log(m)
    return prepararPedido()
  })
  .then(m => {
    console.log(m)
    return entregarPedido()
  })
  .then(m => console.log(m))
  .catch(e => console.log(e))