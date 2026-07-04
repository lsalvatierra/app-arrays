export class Aula {
    constructor(nombreAula) {
        this.nombreAula = nombreAula;
        this.estudiantes = []; // Arreglo que guardará las instancias de Estudiante
    }

    agregarEstudiante(estudiante) {
        this.estudiantes.push(estudiante);
        console.log(`Estudiante ${estudiante.nombre} agregado al aula ${this.nombreAula}.`);
    }

    mostrarReporte() {
        console.log(`--- Reporte de Notas: Aula ${this.nombreAula} ---`);
        this.estudiantes.forEach(estudiante => {
            console.log(`Alumno: ${estudiante.nombre} | Nota: ${estudiante.nota} | Estado: ${estudiante.obtenerEstado()}`);
        });
    }
}