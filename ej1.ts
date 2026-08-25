interface Equipo {
    nombre: string;
    tipo: string;
    estado: "disponible" | "en reparacion";
}

class Inventario {
    // static hace que el atributo instancia pertenezca a la clase general y no solo a una instancia
    private static instancia: Inventario;
    private equipos: Equipo[];

    private constructor() {
        this.equipos = [];
    }

    public static obtenerInstancia(): Inventario {
        if (!this.instancia) {
            Inventario.instancia = new Inventario()
        }
        return Inventario.instancia;
    }

    agregarEquipo(nombre: string, tipo: string, estado: "disponible" | "en reparacion") {
        const nuevoEquipo: Equipo = { nombre, tipo, estado };
        this.equipos.push(nuevoEquipo);
    }

    listarEquipos() {
        return this.equipos;
    }
}

const inventario = Inventario.obtenerInstancia();
inventario.agregarEquipo("A01", "Celular", "disponible")

console.log(inventario.listarEquipos())
