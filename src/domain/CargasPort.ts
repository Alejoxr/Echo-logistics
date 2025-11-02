import { CargasInterface } from "./CargasInterface";

export interface CargasPort{
    // Crear una nueva carga
    createCarga(carga: Omit<CargasInterface, "id" | "cod_transportista" | "cod_cliente"> & { cod_transportista: number; cod_cliente: number }): Promise<number>;
    // Obtener una carga por su ID
    getCargaById(id: number): Promise<CargasInterface | null>;
    // Obtener todas las cargas
    getAllCargas(): Promise<CargasInterface[]>;
    // Obtener cargas por estado
    getCargasByEstadoCarga(est_carga: string): Promise<CargasInterface[]>;
    getCargasByEstado(estado: number): Promise<CargasInterface[]>;
    // Obtener cargas por rango de fechas
    getCargasByFechaRango(fechaInicio: Date, fechaFin: Date): Promise<CargasInterface[]>;
    // Actualizar una carga existente
    updateCarga(id: number, carga: Partial<CargasInterface>): Promise<boolean>;
    // Eliminar una carga existente
    deleteCarga(id: number): Promise<boolean>;

}
