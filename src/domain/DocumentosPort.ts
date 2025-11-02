import { Documentosinterface } from "./DocumentosInterface";

export interface DocumentosPort{
    createDocumento(documento:Omit<Documentosinterface,"id">): Promise<number>;
    getDocumentoById(id:number): Promise<Documentosinterface | null>;
    getAllDocumento(): Promise<Documentosinterface[]>;//Arreglo de objetos de tipo user
    updateDocumento(id:number, documento:Partial<Documentosinterface>): Promise<boolean>;
    deleteDocumento(id:number): Promise<boolean>;
}
