interface Equipo {
    nombre: string;
    tipo: string;
    estado: "disponible" | "en reparacion";
}

class Inventario {
    // static hace que el atributo instancia pertenezca a la clase general y no solo a una instancia
    private static instancia: Inventario;
    private equipos: Equipo[] = [];

    private constructor() { }

    public static obtenerInstancia(): Inventario {
        if (!this.instancia) {
            Inventario.instancia = new Inventario()
        }
        return Inventario.instancia;
    }

    public agregarEquipo(nombre: string, tipo: string, estado: "disponible" | "en reparacion"): void {
        const nuevoEquipo: Equipo = { nombre, tipo, estado };
        this.equipos.push(nuevoEquipo);
    }

    public listarEquipos(): Equipo[] {
        return this.equipos;
    }
}

const inventario = Inventario.obtenerInstancia();
inventario.agregarEquipo("A01", "Celular", "disponible")

console.log(inventario.listarEquipos())
