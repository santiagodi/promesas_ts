async function procesarPedido(): Promise<void> {
  function tomarPedido() {
    return new Promise(r => setTimeout(() => r("Pedido recibido"), 1000))
  }
  function prepararPedido() {
    return new Promise((r, j) => {
      setTimeout(() => {
        Math.random() > 0.3 ? r("Pedido en preparación") : j("Error al preparar el pedido")
      }, 2000)
    })
  }
  function entregarPedido() {
    return new Promise(r => setTimeout(() => r("Pedido entregado al cliente"), 1500))
  }

  try {
    console.log(await tomarPedido())
    console.log(await prepararPedido())
    console.log(await entregarPedido())
  } catch (e) {
    console.log(e)
  }
}

async function ejecutarPedidos(): Promise<void> {
  const p1 = procesarPedido()
  const p2 = procesarPedido()
  const p3 = procesarPedido()
  await Promise.all([p1, p2, p3])
  console.log("Todos los pedidos han sido completados")
}

ejecutarPedidos()