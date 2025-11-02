import { CargasApplicationService } from "../../application/CargasApplicationService";
import { Request, Response } from "express"; //permite hacer mas optima las peticiones
import { CargasInterface } from "../../domain/CargasInterface";

export class CargasController {
    private app: CargasApplicationService;
    constructor(application: CargasApplicationService) {
        this.app = application;
    }

    async createCarga(req: Request, res: Response) {
        try {
            const { cod_cliente, cod_transportista, origen, destino, fecha_carga,
                fecha_envio, est_carga, valor, obs, estado } = req.body
            if (!Number.isInteger(cod_cliente) || cod_cliente <= 0) {
                return res
                    .status(400)
                    .json({ error: "Código de cliente inválido" });
            }
            if (!Number.isInteger(cod_transportista) || cod_transportista <= 0) {
                return res
                    .status(400)
                    .json({ error: "Código de transportista inválido" });
            }
            if (/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/.test(origen)) {
                return res
                    .status(400)
                    .json({ error: "Origen inválido" });

            }
            if (/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/.test(destino)) {
                return res
                    .status(400)
                    .json({ error: "destino inválido" });

            }
            if (isNaN(Date.parse(fecha_carga))) {
                return res
                    .status(400)
                    .json({ error: "Fecha de carga inválida" });

            }
            if (isNaN(Date.parse(fecha_envio))) {
                return res
                    .status(400)
                    .json({ error: "Fecha de envio inválida" });

            }
            if (new Date(fecha_carga) > new Date(fecha_envio)) {
                return res
                    .status(400)
                    .json({ error: "La fecha de carga no puede ser mayor a la de envío" });
            }
            if (!/^(Pendiente|En tránsito|Entregado)?$/i.test(est_carga)) {
                return res
                    .status(400)
                    .json({ error: "Estado de carga inválido, debe ser pendiente, en transito o entregado" });

            }
            if (!/^\d+(\.\d{1,2})?$/.test(valor)) {
                return res
                    .status(400)
                    .json({ error: "precio invalido" });


            }

            if (!/^.{1,100}$/.test(obs)) {
                return res
                    .status(400)
                    .json({ error: "texto invalido" });


            }
            if (estado !== undefined && ![0, 1].includes(estado))
                return res
                    .status(400)
                    .json({ error: "El estado debe ser 0 (inactivo) o 1 (activo)" });


            const carga: Omit<CargasInterface, "id"> = {
                cod_cliente, cod_transportista, origen, destino, fecha_carga,
                fecha_envio, est_carga, valor, obs, estado
            };
            const cargaId = await this.app.createCarga(carga);
            return res
                .status(201)
                .json({ message: "carga creado con éxito", cargaId })

        } catch (error) {
            if (error instanceof Error) {
                return res.status(500)
                    .json({
                        error: "Error interno en el Servidor",
                        details: error.message
                    })

            }
            return res.status(500).json({ error: "Error interno del servidor" });
        }

    }
    async getCargaById(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id); // casteo para que el dato se vuelva entero
            if (isNaN(id)) {
                return res.status(400).json({ error: "ID inválido, debe ser un número" })
            }
            const carga = await this.app.getCargaById({ id })
            if (!carga)
                return res.status(404).json({ error: "Usuario no encontrado" });
            return res.status(200).json(carga);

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
    async getAllCargas(req: Request, res: Response): Promise<Response> {
        try {
            const carga = await this.app.getAllCargas();
            return res.status(200).json(carga);
        } catch (error) {
            return res.status(500).json({ message: "Error al obtener usuarios", error });
        }
    }
    async getCargasByFechaRango(req: Request, res: Response) {
        try {
            const { fechaInicio, fechaFin } = req.params;

            // Validar que las fechas estén presentes
            if (!fechaInicio || !fechaFin) {
                return res.status(400).json({ error: "Se requieren fecha de Inicio y fecha Fin" });
            }

            const fechaInicioDate = new Date(fechaInicio as string);
            const fechaFinDate = new Date(fechaFin as string);

            // Validar que las fechas sean válidas
            if (isNaN(fechaInicioDate.getTime()) || isNaN(fechaFinDate.getTime())) {
                return res.status(400).json({ error: "Formato de fecha inválido" });
            }

            const cargas = await this.app.getCargasByFechaRango(fechaInicioDate, fechaFinDate);
            
            return res.status(200).json(cargas);
        } catch (error) {
            console.error("Error al obtener cargas por rango de fechas:", error);
            return res.status(500).json({
                error: "Error interno del servidor",
                details: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }

    async updateCarga(req: Request, res: Response) {
        try {
            
            const id = parseInt(req.params.id);
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            console.log("Estado de carga recibido en req.body:", req.body.est_carga);
            const { cod_cliente, cod_transportista, origen, destino, fecha_carga,
                fecha_envio, est_carga, valor, obs, estado } = req.body;
    
            // Validaciones corregidas
            if (!Number.isInteger(cod_cliente) || cod_cliente <= 0) {
                return res.status(400).json({ error: "Código de cliente inválido" });
            }
    
            if (!Number.isInteger(cod_transportista) || cod_transportista <= 0) {
                return res.status(400).json({ error: "Código de transportista inválido" });
            }
    
            if (/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/.test(origen)) {
                return res.status(400).json({ error: "Origen inválido, solo letras y espacios" });
            }
    
            if (/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/.test(destino)) {
                return res.status(400).json({ error: "Destino inválido, solo letras y espacios" });
            }
    
            if (isNaN(Date.parse(fecha_carga))) {
                return res.status(400).json({ error: "Fecha de carga inválida" });
            }
    
            if (isNaN(Date.parse(fecha_envio))) {
                return res.status(400).json({ error: "Fecha de envío inválida" });
            }
    
            if (new Date(fecha_carga) > new Date(fecha_envio)) {
                return res.status(400).json({ error: "La fecha de carga no puede ser mayor a la de envío" });
            }
    
            if (!["Pendiente", "En tránsito", "Entregado"].includes(est_carga)) {
                return res.status(400).json({ error: "Estado de carga inválido, debe ser Pendiente, En tránsito o Entregado" });
            }
            console.log("Llamando a updateCarga con ID:", id, "y datos:", req.body);
    
            if (!/^\d+(\.\d{1,2})?$/.test(valor)) {
                return res
                    .status(400)
                    .json({ error: "precio invalido" });


            }
    
            if (typeof obs !== "string" || obs.length > 100) {
                return res.status(400).json({ error: "Observaciones inválidas, máximo 100 caracteres" });
            }
    
            if (estado !== undefined && ![0, 1].includes(estado)) {
                return res.status(400).json({ error: "El estado debe ser 0 (inactivo) o 1 (activo)" });
            }
    
            // Verificar si la carga existe antes de actualizar
            const cargaExistente = await this.app.getCargaById({id});
            if (!cargaExistente) {
                return res.status(404).json({ error: "Carga no encontrada" });
            }
    
            // Realizar la actualización
            const updated = await this.app.updateCarga(id, {
                cod_cliente,
                cod_transportista,
                origen,
                destino,
                fecha_carga,
                fecha_envio,
                est_carga,
                valor,
                obs,
                estado,
            });
    
            if (!updated) {
                return res.status(400).json({ error: "No se realizaron cambios en la carga" });
            }
    
            return res.status(200).json({ message: "Carga actualizada con éxito" });
    
        } catch (error) {
            console.error("Error al actualizar la carga:", error);
            return res.status(500).json({
                error: "Error interno del servidor",
                details: error instanceof Error ? error.message : "Error desconocido",
            });
        }
    }
    async deleteCarga(req: Request, res: Response) {
        try {
          const id = parseInt(req.params.id);
          if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
    
          const deleted = await this.app.deleteCarga(id);
          if (!deleted)
            return res.status(404).json({ error: "Carga no encontrado" });
    
          return res.status(200).json({ message: "Carga eliminada con éxito" });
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

      async getCargasByEstadoCarga(req: Request, res: Response): Promise<Response> {
        try {
            const { estado_carga } = req.params;
    
            // Definir los valores permitidos para el estado de carga
            const estadosValidos = ["Pendiente", "En tránsito", "Entregado"];
    
            if (!estado_carga) {
                return res.status(400).json({ error: "El estado de carga es requerido." });
            }
    
            if (!estadosValidos.includes(estado_carga)) {
                return res.status(400).json({
                    error: " debe ser pendiente, en transito o entregado."
                });
            }
    
                
            const cargas = await this.app.getCargasByEstadoCarga(estado_carga);
    
            return res.status(200).json(cargas);
        } catch (error) {
            console.error("Error al obtener cargas por estado:", error);
            return res.status(500).json({
                error: "Error interno del servidor",
            });
        }
    }







}
