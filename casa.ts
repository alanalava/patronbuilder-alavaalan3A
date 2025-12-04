// ==========================================
// 1. EL PRODUCTO (Solución al problema de las 5 casas)
// ==========================================
// En lugar de tener "CasaConPiscina", "CasaConGaraje", etc.,
// tenemos una sola clase configurable.
class Casa {
    public partes: string[] = [];
    public tieneGaraje: boolean = false;
    public tienePiscina: boolean = false;
    public tieneEstatuas: boolean = false;
    public tieneJardin: boolean = false;

    public listarCaracteristicas(): void {
        console.log(`\n--- Tu Casa Nueva ---`);
        console.log(`Partes: ${this.partes.join(', ')}`);
        console.log(`Extras: 
            Garaje: ${this.tieneGaraje ? 'Sí' : 'No'}
            Piscina: ${this.tienePiscina ? 'Sí' : 'No'}
            Estatuas: ${this.tieneEstatuas ? 'Sí' : 'No'}
            Jardín: ${this.tieneJardin ? 'Sí' : 'No'}
        `);
    }
}

// ==========================================
// 2. LA INTERFAZ BUILDER (El contrato)
// ==========================================
interface ConstructorDeCasa {
    reset(): void;
    // Pasos básicos
    construirParedes(): void;
    construirTecho(): void;
    
    // Pasos opcionales (Solución al constructor gigante)
    construirGaraje(): void;
    construirPiscina(): void;
    construirEstatuas(): void;
    construirJardin(): void;
}

// ==========================================
// 3. BUILDER CONCRETO (El albañil)
// ==========================================
class ConstructorCasaFull implements ConstructorDeCasa {
    private casa!: Casa;

    constructor() {
        this.reset();
    }

    public reset(): void {
        this.casa = new Casa();
    }

    public construirParedes(): void {
        this.casa.partes.push("Paredes de Concreto");
    }

    public construirTecho(): void {
        this.casa.partes.push("Techo de Tejas");
    }

    public construirGaraje(): void {
        this.casa.tieneGaraje = true;
    }

    public construirPiscina(): void {
        this.casa.tienePiscina = true;
    }

    public construirEstatuas(): void {
        this.casa.tieneEstatuas = true;
    }

    public construirJardin(): void {
        this.casa.tieneJardin = true;
    }

    // Método para entregar el producto y reiniciar el builder
    public obtenerResultado(): Casa {
        const resultado = this.casa;
        this.reset();
        return resultado;
    }
}

// ==========================================
// 4. DIRECTOR (El jefe de obra - Opcional)
// ==========================================
class Director {
    private builder: ConstructorDeCasa;

    constructor(builder: ConstructorDeCasa) {
        this.builder = builder;
    }

    public setBuilder(builder: ConstructorDeCasa): void {
        this.builder = builder;
    }

    // Opción A: Construir una casa simple
    public construirCasaSimple(): void {
        this.builder.reset();
        this.builder.construirParedes();
        this.builder.construirTecho();
    }

    // Opción B: Construir una casa de lujo (Usa todos los extras)
    public construirCasaDeLujo(): void {
        this.builder.reset();
        this.builder.construirParedes();
        this.builder.construirTecho();
        this.builder.construirGaraje();
        this.builder.construirPiscina();
        this.builder.construirEstatuas();
        this.builder.construirJardin();
    }
}

// ==========================================
// 5. CLIENTE (Tú usándolo)
// ==========================================
function main() {
    // 1. Contratamos al constructor
    const builder = new ConstructorCasaFull();
    
    // 2. Contratamos al director
    const director = new Director(builder);

    console.log("CLIENTE: Quiero una casa básica estándar.");
    director.construirCasaSimple();
    const casaBasica = builder.obtenerResultado();
    casaBasica.listarCaracteristicas();

    console.log("CLIENTE: Ahora quiero la casa de lujo con todo.");
    director.construirCasaDeLujo();
    const casaLujo = builder.obtenerResultado();
    casaLujo.listarCaracteristicas();

    console.log("CLIENTE: Ahora quiero una personalizada (solo con piscina y jardín).");
    // Aquí usamos el Builder directamente sin el Director (Patrón fluido)
    builder.construirParedes();
    builder.construirTecho();
    builder.construirPiscina(); // <--- Solo lo que quiero
    builder.construirJardin();  // <--- Solo lo que quiero
    const casaPersonalizada = builder.obtenerResultado();
    casaPersonalizada.listarCaracteristicas();
}

// Ejecutar
main();
