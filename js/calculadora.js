 //inicializamos con window.onload  para que se espere a que carge toda la página antes de comenzar a operar. Esto no permite ejecutar nada hasta que no se carge la página completamente
 window.onload = iniciar;

 function iniciar(){
    let btnCalcular = document.getElementById("btnCalcular");

    btnCalcular.addEventListener("click", clickBtnCalcular);
 }

 function clickBtnCalcular(){
        let txtPeso = document.getElementById("txtPeso");
        let peso = txtPeso.value;

        let txtAltura = document.getElementById('txtAltura');  let altura = txtAltura.value;

        let imc = peso / (altura*altura) ;
        let redondeo = Math.round(imc);

        let resultado = document.getElementById("resultadoIMC");

        if(resultado){
             resultado.innerHTML = `El IMC es: ${redondeo}`;
        } 

 }


