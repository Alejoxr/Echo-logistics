import { TransportistasInterface } from "./TransportistasInterface";

export interface TransportistasPort{
    createTransportista(transportista:Omit<TransportistasInterface,"id">): Promise<number>;
    getTransportistaById(id:number): Promise<TransportistasInterface | null>;
    getTransportistaByEmail(email_transportista:string): Promise<TransportistasInterface | null>;
    getAllTransportista(): Promise<TransportistasInterface[]>;//Arreglo de objetos de tipo user
    updateTransportista(id:number, transportista:Partial<TransportistasInterface>): Promise<boolean>;
    deleteTransportista(id:number): Promise<boolean>;
    getTransportistaByLc(licencia_conduccion:string): Promise<TransportistasInterface | null>;//licencia
}
