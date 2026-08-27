abstract class EquipoComputo {
    nombre: string;
    ram: string;
    procesador: string;

    constructor(
        nombre: string,
        ram: string,
        procesador: string
    ) {
        this.nombre = nombre;
        this.ram = ram;
        this.procesador = procesador;
    }

    abstract detalles(): string;
}

class Notebook extends EquipoComputo {
    detalles(): string {
        return `Tipo: Notebook, Nombre: ${this.nombre}, RAM: ${this.ram}, Procesador: ${this.procesador} `
    }
}

class Desktop extends EquipoComputo {
    detalles(): string {
        return `Tipo: Desktop, Nombre: ${this.nombre}, RAM: ${this.ram}, Procesador: ${this.procesador} `
    }
}

class Servidor extends EquipoComputo {
    detalles(): string {
        return `Tipo: Servidor, Nombre: ${this.nombre}, RAM: ${this.ram}, Procesador: ${this.procesador} `
    }
}

class EquipoFactory {
    public crearEquipo(tipo: string, nombre: string, ram: string, procesador: string) {
        switch (tipo.toLocaleLowerCase()) {
            case "notebook":
                return new Notebook(nombre, ram, procesador);
            case "desktop":
                return new Desktop(nombre, ram, procesador);
            case "servidor":
                return new Servidor(nombre, ram, procesador);
            default:
                throw new Error(`No existe el tipo ${tipo}`);
        }
    }
}

const factory = new EquipoFactory();

const notebook = factory.crearEquipo("NOTEBOOK", "HP", "16GB", "Ryzen 7");

console.log(notebook.detalles())