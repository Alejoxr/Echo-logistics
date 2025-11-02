import { DocumentosApplicationService } from "../../application/DocumentosApplicationService";
import { Request, Response } from "express"; //permite hacer mas optima las peticiones
import { Documentosinterface  } from "../../domain/DocumentosInterface";


export class documentoController{
    private app: DocumentosApplicationService;
    constructor(application: DocumentosApplicationService){
        this.app = application;
    }

    createDocumento(req: Request, res: Response) {
        try {
            // destructuring
            const {id_carga, tipo_documento, archivo_url, fecha_subida, estado_validacion,estadoBD} =req.body;
            // validacion con expressiones regulares

            //id de carga debe ser un número (max 10, para 10 registros)
            if(!/(10|[1-9])$/.test(id_carga))
                return res
                .status(400)
                .json({ 
                    error: "Error en id de carga, solo número entre 1-10"
                });

            //Tipo de documento
            if (!/^(POD|lumper|scale)$/i.test(tipo_documento))
                return res 
                .status(400)
                .json({
                    error: "El tipo de documento debe ser POD, lumper o Scale"
                });
                
            //Validación para URL
            if(!/^(https?:\/\/)([\w-]+(\.[\w-]+)+)(\/[\w-./?%&=]*)?$/.test(archivo_url)) 
                return res 
                .status(400)
                .json({
                error: "La URL debe inicial por http:// o https://"
                });

            if(!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(fecha_subida)) 
                return res 
                .status(400)
                .json({
                  error: "La fecha debe ser AAAA-MM-DD"
                });
                

        // CREAR USUARIO
    const documento: Omit<Documentosinterface, "id"> = {id_carga, tipo_documento, archivo_url, fecha_subida, estado_validacion, estadoBD};
    const documentoId = this.app.createDocumento(documento);
        return res
                .status(201)
                .json({message: "Documento creado con exito", documentoId});
        }catch (error){
            if(error instanceof Error){
            return res.status(500)
            .json({
                error: "Error interno en el Servidor",
                details: error.message
            })
            }
            return res.status(500).json({error: "Error interno del servidor"});
        }
    }
    //Buscar un documento
    async getDocumentoById(req: Request, res: Response){
        try {
          const id = parseInt(req.params.id); // casteo para que el dato se vuelva entero
          if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
          const documento = await this.app.getDocumentoById(id);
          if (!documento)
            return res.status(404).json({ error: "Documento no encontrado" });
          return res.status(200).json(documento);
        } catch (error) {
          if (error instanceof Error) {
            return res
            .status(500)
            .json({
              error: "Error interno del servidor",
              details: error.message,
            });
          }
          return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    //Buscar todos los documentos
    async getAllDocumento(req: Request, res: Response){
        try {
          const documentos = await this.app.getAllDocumento();
          return res.status(200).json(documentos);
        } catch (error) {  
            return res.status(500).json({
                message: "Error interno del servidor", error});
        }
    }

    async updateDocumento(req: Request, res: Response){
        try {
          const id = parseInt(req.params.id);
          if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
          const { id_carga, tipo_documento, archivo_url, fecha_subida, estado_validacion, estadoBD } = req.body;
          if(id_carga && !/(10|[1-9])$/.test(id_carga))
            return res
            .status(400)
            .json({ 
                error: "Error en id de carga, solo número entre 1-10"
            });
            // Validaciones con expresiones regulares

        //Tipo de documento
        if (tipo_documento && !/^(POD|lumper|scale)$/i.test(tipo_documento))
            return res 
            .status(400)
            .json({
                error: "El tipo de documento debe ser POD, lumper o Scale"
            });
            
        //Validación para URL
        if(archivo_url && !/^(https?:\/\/)([\w-]+(\.[\w-]+)+)(\/[\w-./?%&=]*)?$/.test(archivo_url)) 
            return res 
            .status(400)
            .json({
            error: "La URL debe inicial por http:// o https://"
            });

        if(fecha_subida && !/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(fecha_subida)) 
            return res 
            .status(400)
            .json({
              error: "La fecha debe ser AAAA-MM-DD"
            });

        //Validacion para estadoBD
        if (estadoBD !== undefined && ![0, 1].includes(estadoBD))
            return res
                .status(400)
                .json({ error: "El estado debe ser 0 (inactivo) o 1 (activo)" 

            });  
        //Update documento
          const updated = await this.app.updateDocumento(id, {
            id_carga,
            tipo_documento,
            archivo_url,
            fecha_subida,
            estado_validacion,
            estadoBD,
          });
          if (!updated)
            return res
              .status(404)
              .json({ error: "Documento no encontrado o sin cambios" });
          return res.status(200).json({ message: "Documento actualizado con éxito" });
        } catch (error) {
          if (error instanceof Error) {
            return res
              .status(500)
              .json({
                error: "Error interno del servidor",
                details: error.message,
              });
          }
          return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    async deleteDocumento(req: Request, res: Response){
        try {
          const id = parseInt(req.params.id);
          if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
          const deleted = await this.app.deleteDocumento(id);
          if (!deleted)
            return res.status(404).json({ error: "Documento no encontrado" });
          return res.status(200).json({ message: "Documento eliminado con éxito" });
        } catch (error) {
          if (error instanceof Error) {
            return res
              .status(500)
              .json({
                error: "Error interno del servidor",
                details: error.message,
              });
          }
          return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

} 

