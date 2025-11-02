//nos comunicamos con el servicio de dominip
import { TransportistasApplicationService } from "../../application/TransportistasApplicationService";
import { Request, Response } from "express"; //permite hacer mas optima las peticiones
import { TransportistasInterface } from "../../domain/TransportistasInterface";



export class TransportistasControllers{
    private app: TransportistasApplicationService;
    constructor(application: TransportistasApplicationService){
        this.app = application;
    }

    async createTransportista(req: Request, res: Response) {
        try {
            // destructuring
            const {nombre_transportista,telefono,email_transportista,empresa,licencia_conduccion, estadoBD} =req.body;
            // validacion con expressiones regulares
            if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/.test(nombre_transportista.trim())) {
              return res
              .status(400)
              .json
              ({ error: "Error en el nombre, solo debe contener letras" });
          }
            if(!/^\d{10}$/.test(telefono)) 
                return res 
              .status(400)
              .json({
                  error: "Error numero de telefono debe ser de 10 digitos sin indicativo"
                    });
            if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email_transportista))
                return res 
                .status(400)
                .json({
                    error: "Error en el correo electrónico"
                });
                if (!/^[A-Za-z0-9]{7}$/.test(licencia_conduccion.trim())) {
                  return res.status(400).json({
                      error: "La licencia de conducción debe tener exactamente 7 caracteres (letras y números)."
                  });
              }

                if (!/^\d{10}$/.test(licencia_conduccion)) {
                    return res
                    .status(400)
                    .json({
                        error: "El número de licencia debe tener exactamente 10 dígitos."
                    });
                }
                  ////REVISAR
                  if (estadoBD !== undefined && ![0, 1].includes(estadoBD))
                    return res
                      .status(400)
                      .json({ error: "El estado debe ser 0 (inactivo) o 1 (activo)" });
                      //CREAR TRANSPORTISTA
                    const transportistas: Omit<TransportistasInterface, "id"> = {nombre_transportista,telefono,email_transportista,empresa, licencia_conduccion,estadoBD};
                    const transportistasId = await this.app.createTransportista(transportistas);                   
                     return res
                    .status(201)
                    .json({message: "Transportista creado con éxito", transportistasId});
          }catch (error) {
            if(error instanceof Error) {
              return res.status(500)
              .json({
                error: "Error interno en el Servidor",
                details: error.message
              })
            }
            return res.status(500).json({error: "Error interno del servidor"});
          }
        }
        async getTransportistaById(req: Request, res: Response) { 
          try {
            const id = parseInt(req.params.id); // casteo para que el dato se vuelva entero
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            const transportista = await this.app.getTransportistaById(id);
            if (!transportista)
              return res.status(404).json({ error: "Usuario no encontrado" });
            return res.status(200).json(transportista);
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

        
        async getTransportistaByLc(req: Request, res: Response) { ///busqueda por licencia
            try {
              const licencia_conduccion = req.params.licencia_conduccion; 

              if ( !licencia_conduccion) return res.status(400).json({ error: "Licencia invalida" });
              const transportista = await this.app.getTransportistaByLc(licencia_conduccion);
                            if (!transportista)
                return res.status(404).json({ error: "licencia no encontrada" });
              return res.status(200).json(transportista);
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
        async getTransportistaByEmail(req: Request, res: Response) {
          try {
            const { email_transportista } = req.params;
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email_transportista))
              throw new Error("Correo electrónico no válido.");
            const transportista = await this.app.getTransportistaByEmail(email_transportista);
            if (!transportista) {
              return res.status(404).json({ message: "Usuario no encontrado" });
              }
              return res.status(200).json(transportista);
            } catch (error) {
              if (error instanceof Error) {
                return res.status(400).json({ error: error.message });
              }
              return res.status(500).json({ error: "Error interno del servidor" });
            }
          }
    
          async getAllTransportista(req: Request, res: Response): Promise<Response> {
            try {
                const transportistas = await this.app.getAllTransportista();
                return res.status(200).json(transportistas);
            } catch (error) {
                return res.status(500).json({ message: "Error al obtener transportistas", error });
            }
        }
    
        async updateTransportista(req: Request, res: Response) {
            try {
              const id = parseInt(req.params.id);
              if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
        
              const {nombre_transportista,telefono,email_transportista,empresa, licencia_conduccion,estadoBD} = req.body;
        
              // Validaciones antes de actualizar
              if (nombre_transportista && !/^[a-zA-Z\s]{3,}$/.test(nombre_transportista.trim()))
                return res
                  .status(400)
                  .json({
                    error:
                      "El nombre debe tener al menos 3 caracteres y solo contener letras",
                  });
            if(!/^\d{10}$/.test(telefono)) 
                    return res 
                  .status(400)
                  .json({
                      error: "Error numero de telefono debe ser de 10 digitos sin indicativo"
                        });
              if (email_transportista && !/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email_transportista))
                return res.status(400).json({ error: "Correo electrónico no válido" });

              if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ0-9]+)*$/.test(empresa.trim())) {
                return res.status(400).json({
                    error: "Ingrese solo texto y números."
                });
            }
            if (!/^[A-Za-z0-9]{7}$/.test(licencia_conduccion.trim())) {
              return res.status(400).json({
                  error: "La licencia de conducción debe tener exactamente 7 caracteres (letras y números)."
              });
          }////
              if (estadoBD !== undefined && ![0, 1].includes(estadoBD))
                return res
                  .status(400)
                  .json({ error: "El estado debe ser 0 (inactivo) o 1 (activo)" });
//////
              const updated = await this.app.updateTransportista(id, {
                nombre_transportista,
                telefono,
                email_transportista,
                empresa, 
                licencia_conduccion,
                estadoBD
                
              });
              if (!updated)
                return res
                  .status(404)
                  .json({ error: "Transportista no encontrado o sin cambios" });
        
              return res.status(200).json({ message: "Transportista actualizado con éxito" });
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
          async deleteTransportista(req: Request, res: Response) {
            try {
              const id = parseInt(req.params.id);
              if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
        
              const deleted = await this.app.deleteTransportista(id);
              if (!deleted)
                return res.status(404).json({ error: "Transportista no encontrado" });
        
              return res.status(200).json({ message: "Transportista eliminado con éxito" });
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