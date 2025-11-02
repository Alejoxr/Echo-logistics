import { Repository } from "typeorm";
import { AppDataSource } from "../config/data_base";
import { DocumentosPort } from "../../domain/DocumentosPort";
import { Documentosinterface  } from "../../domain/DocumentosInterface";
import { documentos } from "../entities/DocumentosEntity";
import { object } from "joi";

export class DocumentosAdapter implements DocumentosPort{
    private documentoRepository: Repository <documentos>
    constructor (){
        this.documentoRepository = AppDataSource.getRepository(documentos)

    }
    
    // Transforma la entidad de modelo de dominio(interface.ts)
    private toDomain (document:documentos):Documentosinterface{
        return{
            id: document.id_documento,
            id_carga: document.id_carga,
            tipo_documento:document.tipo_documento,
            archivo_url:document.archivo_url,
            fecha_subida:document.fecha_subida,
            estado_validacion:document.estado_validacion,
            estadoBD:document.estadoBD
        }
    }
    //
    private toEntity(documento:Omit<Documentosinterface,"id">):documentos{
        const DocumentosEntity =  new documentos();
        /*DocumentosEntity.id_documento = documento.id_documento;*/
        DocumentosEntity.id_carga = documento.id_carga;
        DocumentosEntity.tipo_documento = documento.tipo_documento;
        DocumentosEntity.archivo_url = documento.archivo_url;
        DocumentosEntity.fecha_subida = documento.fecha_subida;
        DocumentosEntity.estado_validacion = documento.estado_validacion;
        DocumentosEntity.estadoBD = documento.estadoBD;
        return DocumentosEntity;

    }

    // crear nuevo Documento
    async createDocumento(documento: Omit<Documentosinterface, "id">): Promise<number> {
        try {
            const newDocoment = this.toEntity(documento);
            const saveDocoment = await this.documentoRepository.save(newDocoment);
            return saveDocoment.id_documento;
        } catch (error) {
            console.error("Error al crear documento",error);
            throw new Error("Error al crear el docuemnto")
        }
    }

    // Buscar por id
    async getDocumentoById(id: number): Promise<Documentosinterface | null> {
       try {
        const documento = await this.documentoRepository.findOne({where: {id_documento:id}});
        return documento ? this.toDomain(documento):null;
       } catch (error) {
        console.error("Error al buscar el id del docuemnto:",error);
        throw new Error("Error al buscar el documento");
       }
    }
    //Traer todos los registros
    async getAllDocumento(): Promise<Documentosinterface[]> {
        try {
            const alldocuments = await this.documentoRepository.find();
            return alldocuments.map(this.toDomain);
        } catch (error) {
            console.error("Error en datos:",error);
            throw new Error("Error al buscar documentos");
        }
    }

    //Actualizar un documento
    async updateDocumento(id: number, documento: Partial<Documentosinterface>): Promise<boolean> {
        try {
            const existDocumento = await this.documentoRepository.findOne({ where: { id_documento: id } });
            if (!existDocumento) return false;

            // Actualizo solo los campos enviados
            Object.assign(existDocumento, {
                id_carga: documento.id_carga ?? existDocumento.id_carga,
                tipo_documento: documento.tipo_documento ?? existDocumento.tipo_documento,
                archivo_url: documento.archivo_url ?? existDocumento.archivo_url,
                fecha_subida: documento.fecha_subida ?? existDocumento.fecha_subida,
                estado_validacion: documento.estado_validacion ?? existDocumento.estado_validacion,
                estadoBD: documento.estadoBD ?? existDocumento.estadoBD
            });

            await this.documentoRepository.save(existDocumento);
            return true;
        } catch (error) {
            console.error("Error al actualizar los datos del documento:", error);
            throw new Error("Error al actualizar los datos del documento");
        }
    }

    async deleteDocumento(id: number): Promise<boolean> {
        try {
            const existDocumento = await this.documentoRepository.findOne({ where: { id_documento: id } });
            if (!existDocumento) return false;
            //Actualizamos solo el estatus a 0 que es dado de baja
            Object.assign(existDocumento,{
                estadoBD: 0
            });
            await this.documentoRepository.save(existDocumento);
            return true;
        } catch (error) {
            console.error("Error al eliminar el documento:", error);
            throw new Error("Error al eliminar el documento");
        }
    }
}
