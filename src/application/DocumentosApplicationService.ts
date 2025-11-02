import { Documentosinterface } from "../domain/DocumentosInterface";
import { DocumentosPort } from "../domain/DocumentosPort";


export class DocumentosApplicationService{
    private port: DocumentosPort;
    constructor(port: DocumentosPort){
        this.port = port;

    }
    async createDocumento(documento: Omit<Documentosinterface, "id">): Promise<number> {
        /*const existingDocumento = await this.port.getDocumentoById(documento.id_carga);
        if (existingDocumento) {
          throw new Error("El documento ya se creo");
        } */ 
        return this.port.createDocumento(documento);
        }
    
    async getDocumentoById(id: number): Promise<Documentosinterface | null> {
          return await this.port.getDocumentoById(id);
        }
       
    async getAllDocumento(): Promise<Documentosinterface[]> {
          return await this.port.getAllDocumento();
        }

    async updateDocumento(id: number, documento: Partial<Documentosinterface>): Promise<boolean> {
        const existingDocumento = await this.port.getDocumentoById(id);
        if (!existingDocumento) {
        throw new Error("Documento no encontrado");
        }  
          return this.port.updateDocumento(id, documento);
        }
     
    async deleteDocumento(id: number): Promise<boolean> {
        return await this.port.deleteDocumento(id);
        }
}
