
import { PagosApplicationService } from "../../application/PagosApplicationService";
import { Request, Response } from "express"; //permite hacer mas optima las peticiones
import { PagosInterface } from "../../domain/PagosInterface";

export class PagosController{
    private app: PagosApplicationService;
    constructor(application: PagosApplicationService){
        this.app = application;
    }
  async createPagos(req: Request, res: Response) {
        try {
            // destructuring

            const {id_carga,monto,fecha_pago,estado_pago,motivo_rechazo,estadoBD} =req.body;
            // validacion con expressiones regulares
            // Validación de id_carga
            if (!/^\d+$/.test(id_carga)) {
                return res
                .status(400)
                .json({
                error: "El id carga debe ser un número"
                });
            }

            //  montos
            if (!/^\d+(\.\d{1,2})?$/.test(monto)) {
                return res
                .status(400)
                .json({
                error: "El monto debe ser un número, con hasta dos decimales"
                });
            }
            // fecha de pago
            if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha_pago)) {
                return res.status(400).json({
                error: "La fecha de pago debe ingresarse YYYY-MM-DD"
                });
            }
            ///// estado de pago
            if (!/^(aprobado|rechazado|pendiente)$/i.test(estado_pago)) {
                return res.status(400).json({
                  error: "El estado_pago debe ser 'aprobado', 'rechazado' o 'pendiente'"
                });
              }
            
            // Motivo rechazo
            if (!/^.{1,255}$/.test(motivo_rechazo)) {
                return res.status(400).json({
                  error: "El motivo_rechazo debe tener entre 1 y 255 caracteres"
                });
              }


            //// Estado db
                  if (estadoBD !== undefined && ![0, 1].includes(estadoBD))
                    return res
                      .status(400)
                      .json({ error: "El estado debe ser 0 (inactivo) o 1 (activo)" });
                      //CREAR PAGO
                      const pagos: Omit<PagosInterface, "id_pago"> = {
                        id_carga, monto, fecha_pago, estado_pago, motivo_rechazo, estadoBD,
                        id: 0
                      };
                    const pagosId = await this.app.createPagos(pagos);                   
                     return res
                    .status(201)
                    .json({message: "Pago creado con éxito", pagosId});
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
        /////////////////////
        // PagosControllers.ts

        async getPagosById(req: Request, res: Response) { 
          try {
            const id = parseInt(req.params.id); // casteo para que el dato se vuelva entero
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            const pagos = await this.app.getPagosById(id);
            if (!pagos)
              return res.status(404).json({ error: "pago no encontrado" });
            return res.status(200).json(pagos);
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


              async getPagosByestado_pago(req: Request, res: Response): Promise<Response> {
                try {
                    const { estado_pago } = req.params;
            
                    // Definir los valores permitidos para el estado de carga
                    const estadosValidos = ["aprobado", "pendiente", "rechazado"];
            
                    if (!estado_pago) {
                        return res.status(400).json({ error: "El estado de carga es requerido." });
                    }
            
                    if (!estadosValidos.includes(estado_pago)) {
                        return res.status(400).json({
                            error: " debe ser aprobado, pendiente o rechazado."
                        });
                    }
            
                        
                    const pagos = await this.app.getPagosByestado_pago(estado_pago);
            
                    return res.status(200).json(pagos);
                } catch (error) {
                    console.error("Error al obtener pagos por estado:", error);
                    return res.status(500).json({
                        error: "Error interno del servidor",
                    });
                }
            }

          async getAllPagos(req: Request, res: Response): Promise<Response> {
            try {
                const pagos = await this.app.getAllPagos();
                return res
                .status(200)
                .json(pagos);
            } catch (error) {
                return res.status(500).json({ message: "Error al obtener pagos", error });
            }
        }
        ///ACTUALIZAR TRANSPORTISTAS
        async updatePagos(req: Request, res: Response) {
            try {
              const id = parseInt(req.params.id);
              if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
        
              const {id_carga,monto,fecha_pago,estado_pago,motivo_rechazo,estadoBD} = req.body;
            /////// valiadciones antes de actualizar
            if (!/^\d+$/.test(id_carga)) {
                return res
                .status(400)
                .json({
                error: "El id carga debe ser un número"
                });
            }

            //  montos
            if (!/^\d+(\.\d{1,2})?$/.test(monto)) {
                return res
                .status(400)
                .json({
                error: "El monto debe ser un número, con hasta dos decimales"
                });
            }
            // fecha de pago
            if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha_pago)) {
                return res.status(400).json({
                error: "La fecha de pago debe ingresarse YYYY-MM-DD"
                });
            }
            /////estado de pago
            if (!/^(aprobado|rechazado|pendiente)$/i.test(estado_pago)) {
                return res.status(400).json({
                  error: "El estado_pago debe ser 'aprobado', 'rechazado' o 'pendiente'"
                });
              }
            
            //Motivo rechazo
            if (!/^.{1,255}$/.test(motivo_rechazo)) {
                return res.status(400).json({
                  error: "El motivo_rechazo debe tener entre 1 y 255 caracteres"
                });
              }

              if (estadoBD !== undefined && ![0, 1].includes(estadoBD))
                return res
                  .status(400)
                  .json({ error: "El estado debe ser 0 (inactivo) o 1 (activo)" });
//////
                const updated = await this.app.updatePagos(id, {
                  id_carga,
                  monto,
                  fecha_pago,
                  estado_pago,
                  motivo_rechazo,
                  estadoBD,
              });
              if (!updated)
                return res
                  .status(404)
                  .json({ error: "Pago no encontrado o sin cambios" });
          
                  return res.status(200).json({ message: "Pago actualizado con éxito" });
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
              async deletePagos(req: Request, res: Response) {
                try {
                  const id = parseInt(req.params.id);
                  if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });
            
                  const deleted = await this.app.deletePagos(id);
                  if (!deleted)
                    return res.status(404).json({ error: "Pago no encontrado" });
            
                  return res.status(200).json({ message: "Pago eliminado con éxito" });
                } catch (error) {
                  if (error instanceof Error) {
                    return res
                      .status(500)
                      .json({
                        error: "Pago interno del servidor",
                        details: error.message,
                      });
                  }
                  return res.status(500).json({ error: "Error interno del servidor" });
          }

        
        }
    }
