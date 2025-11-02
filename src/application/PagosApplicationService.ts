import { PagosInterface } from "../domain/PagosInterface";
import { PagosPort } from "../domain/PagosPort";
import { pagos } from "../infraestructure/entities/PagosEntity";




export class PagosApplicationService{
    private port :PagosPort;
    constructor(port: PagosPort){
        this.port = port;

    }

      async createPagos(pago: Omit<PagosInterface, "id">): Promise<number> {
          // Verificar si ya existe un pago con el mismo número de transacción (si tienes un campo único)
          return this.port.createPagos(pago);
      }

      async getPagosById(id: number): Promise<PagosInterface | null> {
                return await this.port.getPagosById(id);
              }

      async getAllPagos(): Promise<PagosInterface[]> {
           return await this.port.getAllPagos();
       }
         async updatePagos(id: number, pago: Partial<PagosInterface>): Promise<boolean> {
           const existingpago = await this.port.getPagosById(id);
           if (!existingpago) {
             throw new Error("pago no encontrado");
           }   
           return this.port.updatePagos(id,pago);
         }
        async getPagosByestado_pago(estado_pago: string): Promise<PagosInterface[]> {
          return await this.port.getPagosByestado_pago(estado_pago);
      }
       async deletePagos(id: number): Promise<boolean> {
         const existingpago = await this.port.getPagosById(id);
         if (!existingpago) {
             throw new Error("pagos no encontrado");
         }
         return await this.port.deletePagos(id);
     }     
}