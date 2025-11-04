function getUsers(): Promise<string[]> {
  return new Promise(r => setTimeout(() => r(["User1", "User2"]), 2000))
}

function getPosts(): Promise<string[]> {
  return new Promise(r => setTimeout(() => r(["Post1", "Post2"]), 3000))
}

Promise.all([getUsers(), getPosts()])
  .then(() => console.log("Usuarios y publicaciones cargados correctamente"))