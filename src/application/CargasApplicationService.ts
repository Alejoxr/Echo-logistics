import { CargasInterface } from "../domain/CargasInterface";
import { CargasPort } from "../domain/CargasPort";



export class CargasApplicationService{
    private port: CargasPort
    constructor(port:CargasPort){
        this.port=port;
    }
    async createCarga(carga: Omit<CargasInterface, "id" | "cod_transportista"| "cod_cliente"    > & { cod_transportista: number ; cod_cliente:number}): Promise<number> {
        return await this.port.createCarga(carga);
      }
     
    async getCargaById ({ id }: { id: number; }): Promise<CargasInterface | null> {
        return await this.port.getCargaById(id)
    }
    async getAllCargas(): Promise<CargasInterface[]> {
        return await this.port.getAllCargas();
      }

    async getCargasByEstadoCarga(est_carga: string): Promise<CargasInterface[]> {
        return await this.port.getCargasByEstadoCarga(est_carga);
      }
    
    async getCargasByEstado(estado: number): Promise<CargasInterface[]> {
        return this.port.getCargasByEstado(estado);
      }
    
    async getCargasByFechaRango(fechaInicio: Date, fechaFin: Date): Promise<CargasInterface[]> {
        return this.port.getCargasByFechaRango(fechaInicio, fechaFin);
      }
    async updateCarga(id: number, carga: Partial<CargasInterface>): Promise<boolean> {
        const existingCarga = await this.port.getCargaById(id);
        if (!existingCarga)
            throw new Error("Carga no encontrada");
        if (carga.fecha_carga && carga.fecha_envio && carga.fecha_carga > carga.fecha_envio) {
            throw new Error("La fecha de carga no puede ser posterior a la fecha de envío");
        }
        return this.port.updateCarga(id, carga);
      }
    
      async deleteCarga(id: number): Promise<boolean> {
        const existingCarga = await this.port.getCargaById(id);
        if (!existingCarga) {
          throw new Error("Carga no encontrada");
        }
        return this.port.deleteCarga(id);
      }
    


    
}