console.log ("Bienvenido al sistema")

const nombre = prompt("Ingrese su nombre: ")
const edad = parseInt(prompt("Ingrese su edad: "))

const contraseña = prompt("Ingrese su contraseña: ")

if (nombre === "") {
    console.error("El nombre no puede estar vacio");
}

else if (edad < 18){
    console.error ("N puede ingresar si es menor de edad")
}

else if (contraseña.length <= 6){
    
    console.log("Error: La contraseña deb tener 6 o mas caracteres")

}

else{
    console.log ("Todos tus datos son correctos bienvenido" +nombre+ "al sistema" )
}

let edad_deaca_a_diesaños = edad + 10
console.log(nombre + " Tienes " + edad + " Y tu edad aca a 10 años va a ser " + edad_deaca_a_diesaños)





