export class Estudiante {
    constructor(nombre, nota) {
        this.nombre = nombre;
        this.nota = nota;
    }

    obtenerEstado() {
        return this.nota >= 13 ? 'Aprobado' : 'Desaprobado';
    }
}