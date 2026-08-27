class InventarioViejo {
    public items: any[] = [];

    public agregarItem(item: any): void {
        this.items.push(item)
    }

    public getItems(): any[] {
        return this.items;
    }
}

interface Equipo {
    nombre: string;
    tipo: string;
    estado: string;
}

interface Inventario {
    agregarEquipo(nombre: string, tipo: string, estado: string): void;
    listarEquipos(): Equipo[];
}

class AdaptorInventario implements Inventario {
    private inventarioViejo: InventarioViejo;

    constructor(inventarioViejo: InventarioViejo) {
        this.inventarioViejo = inventarioViejo;
    }

    public agregarEquipo(nombre: string, tipo: string, estado: string): void {
        const nuevoItem = { nombre, tipo, estado };
        this.inventarioViejo.agregarItem(nuevoItem);
    }

    public listarEquipos(): Equipo[] {
        return this.inventarioViejo.getItems();
    }
}

const inventarioViejo = new InventarioViejo();
const adaptador = new AdaptorInventario(inventarioViejo);

adaptador.agregarEquipo("HP", "Notebook", "Disponible");
adaptador.agregarEquipo("Dell", "Notebook", "Disponible");
adaptador.agregarEquipo("Lenovo", "Notebook", "Disponible");

console.log(adaptador.listarEquipos())