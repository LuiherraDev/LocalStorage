// function recogerDatos() {
//   console.log("Recogiendo datos de los inputs...");
// }

const miBoton = document.querySelector("#miBoton");
const almacen = JSON.parse(localStorage.getItem("almacen")) || [];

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
  console.log("he clickado")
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

const objeto1 = {
    nombre : "Luis" ,
    apellido : "Hernandez" ,
    edad : 35 ,
    direccion : {
        ciudad : "puertoSagunto" ,
        cd : 46520
    }
}

const objeto2 = {
    nombre : "Luis2" ,
    apellido : "Hernandez2" ,
    edad : 35 
}

const array = [ objeto1 , objeto2 ]


// OPTIONAL CHAINING "?"

array.forEach(element => {
    console.log(element.direccion && element.direccion.ciudad)
});


// 3 ejercicios. 1 añadir un boton por linea agregada qye al pulsarlo borre esa linea. Agregar un botton general que borre todo. Si falta por poner algun input, no se pinta una nueva linea