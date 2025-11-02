import { TransportistasInterface } from "../domain/TransportistasInterface";
import { TransportistasPort } from "../domain/TransportistasPort";




export class TransportistasApplicationService{
    private port :TransportistasPort;
    constructor(port: TransportistasPort){
        this.port = port;

    }
    async createTransportista(transportista: Omit<TransportistasInterface, "id">): Promise<number> {
        const existingTransportista= await this.port.getTransportistaByEmail(transportista.email_transportista);
        if (existingTransportista) {
          throw new Error("El email ya está registrado");
        }  
        return this.port.createTransportista(transportista);
      }
      async getTransportistaById(id: number): Promise<TransportistasInterface | null> {
          return await this.port.getTransportistaById(id);
        }
        async getTransportistaByEmail(email: string): Promise<TransportistasInterface | null> {
          return await this.port.getTransportistaByEmail(email);
        }
        async getTransportistaByLc(licencia_conduccion : string): Promise<TransportistasInterface | null> {
          return await this.port.getTransportistaByLc(licencia_conduccion );
        }
        async getAllTransportista(): Promise<TransportistasInterface[]> {
          return await this.port.getAllTransportista();
      }
        async updateTransportista(id: number, transportista: Partial<TransportistasInterface>): Promise<boolean> {
          const existingTransportista = await this.port.getTransportistaById(id);
          if (!existingTransportista) {
            throw new Error("transportista no encontrado");
          }
          if (transportista.email_transportista) {
            const emailTaken = await this.port.getTransportistaByEmail(transportista.email_transportista);
            if (emailTaken && emailTaken.id !== id) {
              throw new Error("El email ya está en uso");
            }
          }    
          return this.port.updateTransportista(id, transportista);
        }
     
      

      async deleteTransportista(id: number): Promise<boolean> {
        const existingTransportista = await this.port.getTransportistaById(id);
        if (!existingTransportista) {
            throw new Error("Transportista no encontrado");
        }
        return await this.port.deleteTransportista(id);
    }
}

