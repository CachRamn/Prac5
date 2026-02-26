/*definimos las variables del html
las que vamos a querer que cambien elijiéndolas con respecto a su id 
que nosotros mismos asignamos*/

const boton = document.getElementById('interruptor');
/*En este caso tenemos que a la variable cuerpo le asignamos el body del html*/
const cuerpo = document.body;
const sol = document.getElementById('icono-sol');
const luna = document.getElementById('icono-luna');
const mensaje = document.getElementById('mensaje');


//definimos la funcion de escucha al boton
boton.addEventListener('click', () => {

    //Esta línea alterna (toggle) la clase CSS 'modo-noche' en el elemento body del HTML
    cuerpo.classList.toggle('modo-noche');

    if (cuerpo.classList.contains('modo-noche')) {

        //Aquí definimos que si el cuerpo tiene la clase 'modo-noche' entonces el icono del sol 
        // se oculte y el de la luna se muestre, ademas de cambiar el texto del boton y del mensaje
        sol.classList.add('oculto');
        luna.classList.remove('oculto');
        
        // Cambiamos el texto del botón y del mensaje para reflejar el cambio al modo noche
        boton.innerText = "Hacer de Dia"; 
        mensaje.innerText = "Te ha hablado Dross y te deseo Buenas Noches";
        console.log("Iniciando transición al anochecer..."); 

        /* y durante el else hacemos exactamente lo contrario, es decir, si el cuerpo no tiene la clase 
         'modo-noche' entonces el icono del sol se muestre y el de la luna se oculte, ademas de cambiar 
         el texto del boton y del mensaje para reflejar el cambio al modo dia */
    } else {
        
        sol.classList.remove('oculto');
        luna.classList.add('oculto');
        
        boton.innerText = "Hacer de Noche";
        mensaje.innerText = "¡Buenos dias estrellitas, la tierra les dice hola!";
        console.log("Iniciando transición al amanecer...");
    }
});