// function recogerDatos() {
//   console.log("Recogiendo datos de los inputs...");
// }

const miBoton = document.querySelector("#miBoton");
const almacen = JSON.parse(localStorage.getItem("almacen"));

setTimeout(() => {
    console.log("SOY GER")
}, 2000);

for(let i=0; i<10000; i++) {
  console.log("i",  i);
  if(i === 9999) {
    console.log("YA HE TERMINADO EL BUCLE");
  }
}

console.log("SOY LUIS")

setTimeout(() => {
    console.log("SOY GER2")
}, 1000);

const pintarDatos = () => {
  const contenedor = document.querySelector("#contenedor");
  contenedor.innerHTML = "";
  almacen.forEach((item) => {
    const { nombre, apellido, edad } = item;
    contenedor.innerHTML += `${nombre} - ${apellido} - ${edad} <br>`;
  })
}

pintarDatos();

miBoton.addEventListener("click", () => {
  
  const nombre = document.querySelector("#input1").value;
  const apellido = document.querySelector("#input2").value;
  const edad = document.querySelector("#input3").value;

  const montarObjeto = {
    nombre,
    apellido,
    edad
  }

  almacen.push(montarObjeto);
  console.log(almacen);

  localStorage.setItem("almacen", JSON.stringify(almacen));

  pintarDatos();
})
