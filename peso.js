function CalcularIMC(){

    //Entrada De Dados

    let valorPeso = document.getElementById("peso").value;
    let valorAltura = document.getElementById("altura").value;

    //Processamento

    let IMC = Math.trunc(valorPeso / (valorAltura * valorAltura));
    let ClassificaçaoIMC;
    if (IMC <= 18.5) {

        ClassificaçaoIMC = "Magreza";

    } else if (IMC > 18.5 && IMC <= 24.9 ) {
        
        ClassificaçaoIMC = "Normal";

    } else if (IMC >= 25 && IMC <= 29.9 ) {

        ClassificaçaoIMC = "Sobrepeso";
        
    } else if (IMC >= 30 && IMC <= 39.9 ) {

        ClassificaçaoIMC = "Obesidade";

    } else if(IMC >= 40){

        ClassificaçaoIMC = "Obesidade Grave";

    } 

    //Saida

    document.getElementById("valorIMC").textContent = "Valor IMC: " + IMC;
    document.getElementById("statusIMC").textContent = "Classificaçao: " + ClassificaçaoIMC;

}

