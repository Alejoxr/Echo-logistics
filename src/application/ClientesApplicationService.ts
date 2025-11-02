import { ClientInterface } from "../domain/ClientesInterface";
import { ClientPort } from "../domain/ClientesPort";

export class ClientApplicationService{
    private port :ClientPort;
    constructor(port: ClientPort){
        this.port = port;

    }
    async createClient(client: Omit<ClientInterface, "id">): Promise<number> {
        const existingClient = await this.port.getClientByEmail(client.email);
        if (existingClient) {
          throw new Error("El email cliente ya está registrado");
        }  
        return this.port.createClient(client);
        }

        async getClientById(id: number): Promise<ClientInterface | null> {
          return await this.port.getClientById(id);
        }

        async getClientByEmail(email: string): Promise<ClientInterface | null> {
          return await this.port.getClientByEmail(email);
        }

        async getAllClient(): Promise<ClientInterface[]> {
          return await this.port.getAllClient();
        }

        async updateClient(id: number, client: Partial<ClientInterface>): Promise<boolean> {
          const existingClient = await this.port.getClientById(id);
          if (!existingClient) {
            throw new Error("Cliente no encontrado");
          }
          if (client.email) {
            const emailTaken = await this.port.getClientByEmail(client.email);
            if (emailTaken && emailTaken.id !== id) {
              throw new Error("El email cliente ya está en uso");
            }
          }    
          return this.port.updateClient(id, client);
        }
     
        async deleteClient(id: number): Promise<boolean> {
          return await this.port.deleteClient(id);
        }
}

