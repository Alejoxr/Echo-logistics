import { ClientInterface } from "./ClientesInterface";

export interface ClientPort{
    createClient(client:Omit<ClientInterface,"id">): Promise<number>;
    getClientById(id:number): Promise<ClientInterface | null>;
    getClientByEmail(email:string): Promise<ClientInterface | null>;
    getAllClient(): Promise<ClientInterface[]>;//Arreglo de objetos de tipo user
    updateClient(id:number, client:Partial<ClientInterface>): Promise<boolean>;
    deleteClient(id:number): Promise<boolean>;
}
