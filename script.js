console.error("Hola Mundo");

// Meter datos en nuestro almacenamiento local
localStorage.setItem("nombre", "Gerfen");
localStorage.patata = "valor de la patata";

// Sacar datos de nuestro almacenamiento local
const nombre = localStorage.getItem("nombre");
const patata = localStorage.getItem("patata");
console.log(nombre);
console.log(patata);

for(let i=0; i<localStorage.length; i++) {
  let key = localStorage.key(i);
  console.log(`${key}: ${localStorage.getItem(key)}`);
}

// Borrar datos de nuestro almacenamiento local
localStorage.removeItem("patata");

//Borrar todo el almacenamiento local
localStorage.clear();


const persona = {
  username: 'Ivan',
  password: 'contraseñajaja'
}
console.log("Esto es un objeto:", persona);
console.log("Esto es JSON:", JSON.stringify(persona));
const personaJSON = JSON.stringify(persona);
console.log("Esto es un objeto otra vez:", JSON.parse(personaJSON));




localStorage.setItem('user', JSON.stringify({
  username: 'Ivan',
  password: 'contraseñajaja'
}));

const user = JSON.parse(localStorage.getItem('user'));

console.log("Mi objeto", user)


let personajesAnime = ['Levi', 'Mikasa', 'Zoro', 'Luffy', 'Tanjiro', 'Nezuko'];
localStorage.setItem("anime", JSON.stringify(personajesAnime));
let data = JSON.parse(localStorage.getItem("anime"));
console.log("Mi array", data);
