//function pintar(){
    
//    ele.style.backgroundColor = 'yellow'
//}

//const ele = document.getElementById("ele1")
//ele.addEventListener("click", pintar);


//Modificar la función para que reciba el elemento clickeado
//de forma de no tener que seleccionarlo nuevamente

//const ele = document.getElementById("ele1");

//ele.addEventListener("click", function() {
//    this.style.backgroundColor = 'yellow';
//});

//Modifica el código anterior para poder pasarle un color como argumento a la
//función pintar

function pintar(elemento, color ='green') {
    elemento.style.backgroundColor = color;
}

const ele = document.getElementById("ele1");
ele.addEventListener('click', function() {
    pintar(this, 'yellow');
});

pintar(ele);