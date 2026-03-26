function toggleEncuesta(){
  document.getElementById("encuesta").classList.toggle("oculto")
}

function toggleGrafica(){
  document.getElementById("graficaSec").classList.toggle("oculto")
}

// ENCUESTA
let preguntas = [
  "¿Hombres y mujeres deben tener los mismos derechos?",
  "¿Existe desigualdad en tu entorno?",
  "¿Las mujeres tienen menos oportunidades laborales?",
  "¿Los hombres también sufren estereotipos?",
  "¿La educación ayuda a la igualdad?",
  "¿Se debe hablar más del tema en colegios?",
  "¿Las redes afectan la igualdad?",
  "¿Has visto discriminación?",
  "¿Apoyas la igualdad?",
  "¿Es importante para el futuro?"
];

function cargarEncuesta(){
  let cont = document.getElementById("preguntas");

  preguntas.forEach((p,i)=>{
    let div = document.createElement("div");
    div.innerHTML = `
      <p>${p}</p>
      <select id="p${i}">
        <option value="si">Sí</option>
        <option value="no">No</option>
      </select>
    `;
    cont.appendChild(div);
  });
}

cargarEncuesta();

function enviarEncuesta(){
  let si=0;
  for(let i=0;i<preguntas.length;i++){
    if(document.getElementById("p"+i).value==="si"){
      si++;
    }
  }
  document.getElementById("resultadoEncuesta").innerText =
    "Respuestas positivas: "+si+"/10";
}
let imagenes = [
  "img1.jpeg",
  "img2.jpeg",
  "img3.jpeg"
];

let index = 0;

function cambiarSlide(direccion){
  let img = document.getElementById("imgCarrusel");

  if(!img) return; // evita error si no existe

  index += direccion;

  if(index < 0) index = imagenes.length - 1;
  if(index >= imagenes.length) index = 0;

  img.src = imagenes[index];
}

// AUTO CAMBIO
setInterval(()=>{
  cambiarSlide(1);
}, 2000);