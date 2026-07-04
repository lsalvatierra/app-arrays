import { Aula } from "./Aula.js";
import { Estudiante } from "./Estudiante.js";

document.addEventListener('DOMContentLoaded', () => {
    // Arreglo inicial de productos con sus precios
    const productos = [
        { nombre: 'Laptop', precio: 1200, categoria: 'Tecnología' },
        { nombre: 'Teclado Mecánico', precio: 150, categoria: 'Tecnología' },
        { nombre: 'Silla Ergonómica', precio: 300, categoria: 'Muebles' },
        { nombre: 'Monitor 4K', precio: 450, categoria: 'Tecnología' }
    ];

    // 1. filter(): Filtrar productos que pertenezcan a 'Tecnología'
    const tecnologia = productos.filter(p => p.categoria === 'Tecnología');
    console.log('Productos de Tecnología:', tecnologia);

    // 2. map(): Crear un nuevo arreglo solo con los nombres de los productos
    const nombresProductos = productos.map(p => p.nombre);
    console.log('Nombres de productos:', nombresProductos);

    // 3. reduce(): Calcular el costo total de todos los productos
    const costoTotal = productos.reduce((acumulador, producto) => acumulador + producto.precio, 0);
    console.log('Costo total del inventario: $' + costoTotal);

    // 4. find(): Buscar un producto específico por su nombre
    const silla = productos.find(p => p.nombre === 'Silla Ergonómica');
    console.log('Producto encontrado:', silla);


    // Uso del código basado en POO y Arreglos
    const miAula = new Aula('Desarrollo de Interfaces 1');

    // Crear instancias de estudiantes y agregarlas al arreglo del aula
    miAula.agregarEstudiante(new Estudiante('Carlos Mendoza', 15));
    miAula.agregarEstudiante(new Estudiante('Ana Gómez', 11));
    miAula.agregarEstudiante(new Estudiante('Luis Torres', 18));

    // Mostrar la lista completa procesada
    miAula.mostrarReporte();
})