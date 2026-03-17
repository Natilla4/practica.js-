// 1. Objeto .
const motoPrincipal = {
    marca: "Suzuki",
    modelo: "AX100",
    ruedas: 2,
    arrancar() {
        console.log(`${this.marca}: ¡Prendió la AX100!`);
    },
    frenar() {
        console.log(`${this.marca}: ¡Frenó de una vez!`);
    }
};

// 2. Mostrar antes y después de modificar
console.log("--- Objeto Original ---");
console.log(motoPrincipal);

motoPrincipal.marca = "Honda"; // Modificación

console.log("--- Objeto Modificado ---");
console.log(motoPrincipal);

// 3. Función constructora Vehiculo 
function Vehiculo(marca, modelo, ruedas, year, tipo) {
    this.marca = marca;
    this.modelo = modelo;
    this.ruedas = ruedas;
    this.year = year;
    this.tipo = tipo;
    this.arrancar = function() {
        console.log(`${this.marca}: Arrancó el ${this.tipo}`);
    };
    this.frenar = function() {
        console.log(`${this.marca}: Frenó el ${this.tipo}`);
    };
}

// 4. Crear 3 objetos con 'new'
const concho1 = new Vehiculo("Toyota", "Camry", 4, 1998, "Carrito de concho");
const concho2 = new Vehiculo("Nissan", "Sentra", 4, 2002, "Carrito de concho");
const pasola = new Vehiculo("Yamaha", "Artística", 2, 2015, "Motorista");

// 5. Guardar en un arreglo
const autos = [concho1, concho2, pasola];

// 6. Ejecutar al menos 2
console.log("\n--- Pruebas en la calle ---");
concho1.arrancar();
pasola.frenar();

// 7. Mostrar arreglo completo
console.log("\n--- Arreglo completo de vehiculos ---");
console.log(autos);
