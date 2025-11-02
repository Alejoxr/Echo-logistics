import { Repository } from "typeorm";
import { AppDataSource } from "../config/data_base";
import { PagosPort } from "../../domain/PagosPort";
import { PagosInterface } from "../../domain/PagosInterface";
//import {PagosEntity} from "../entities/PagosEntity"
import { pagos } from "../entities/PagosEntity";
import { object } from "joi";


export class PagosAdapter implements PagosPort{
    private PagosRepository: Repository <pagos>
    constructor (){
        this.PagosRepository = AppDataSource.getRepository(pagos)
    }
      // Transforma la entidad de modelo de dominio(interface.ts)

        private toDomain (pay:pagos):PagosInterface{
            return{
                id: pay.id_pago,
                id_carga: pay.id_carga,
                monto: pay.monto,
                fecha_pago: pay.fecha_pago,
                estado_pago: pay.estado_pago,
                motivo_rechazo:pay.motivo_rechazo,
                estadoBD: pay.estadoBD,
            }
        }
            private toEntity(pay:Omit<PagosInterface,"id">):pagos{
                const PagosEntity = new pagos();
                PagosEntity.id_carga = pay.id_carga;
                PagosEntity.monto = pay.monto;
                PagosEntity.fecha_pago = pay.fecha_pago;
                PagosEntity.estado_pago = pay.estado_pago;
                PagosEntity.motivo_rechazo = pay.motivo_rechazo;
                PagosEntity.estadoBD = pay.estadoBD;
                ;
                return PagosEntity;
        
            }
            ///crear pagos
            async createPagos(pay: Omit<PagosInterface, "id">): Promise<number> {
                try {
                    const newPagos = this.toEntity(pay);
                    const savePagos = await this.PagosRepository.save(newPagos);
                    return savePagos.id_pago;
                } catch (error) {
                    console.error("Error al crear el Pago",error);
                    throw new Error("Error al crear el Pago")
                }
            }
            //buscar pagos por Id
           async getPagosById(id: number): Promise<PagosInterface | null> {
                   try {
                    const pay = await this.PagosRepository.findOne({where: {id_pago:id}});
                    return pay ? this.toDomain(pay):null;
                   } catch (error) {
                    console.error("Error al buscar el id del transportista:",error);
                    throw new Error("Error al buscar el transportista");
                   }
                }
            async getAllPagos(): Promise<PagosInterface[]> {
                    try {
                        const AllPagos = await this.PagosRepository.find();
                        return AllPagos.map(this.toDomain);
                    } catch (error) {
                        console.error("Error en datos:",error);
                        throw new Error("Error al buscar transportista");
                    }
                }

            async updatePagos(id: number, pay: Partial<PagosInterface >): Promise<boolean> {
                        try {
                            const existPagos = await this.PagosRepository.findOne({where: {id_pago:id}});
                            if(!existPagos) return false;
                            //actualizo solo los campos enviados
                           Object.assign(existPagos,{
                             id_carga: pay.id_carga ?? existPagos.id_carga,
                             monto:pay.monto ?? existPagos.monto,
                             fecha_pago : pay.fecha_pago ?? existPagos.fecha_pago,
                             estado_pago : pay.estado_pago ?? existPagos.estado_pago,
                             motivo_rechazo : pay.motivo_rechazo ?? existPagos.motivo_rechazo,
                             estadoBD : pay.estadoBD ?? existPagos.estadoBD

                           });
                           await this.PagosRepository.save(existPagos);
                           return true;
                          } catch (error) {
                           console.error("Error en datos:",error);
                           throw new Error("Error al actualizar los datos del pagos");
                          }
                        
                        
                    }
                    async deletePagos(id: number): Promise<boolean> {
                        try {
                            const existPagos = await this.PagosRepository.findOne({where: {id_pago:id}});
                            if(!existPagos) return false;
                            //Actualizamos solo el estatus a 0 que es dado de baja
                           Object.assign(existPagos,{
                            estadoBD:0
                           });
                           await this.PagosRepository.save(existPagos);
                           return true;
                           
                          } catch (error) {
                           console.error("Error en datos:",error);
                           throw new Error("Error al dar de baja el pago");
                           
                          }
                        
                    }

               
                    async getPagosByestado_pago(estado_pago: string): Promise<PagosInterface[]> {
                        const pagos = await this.PagosRepository.find({ where: { estado_pago: estado_pago } });
                        return pagos.map(this.toDomain);
                    }

            }
    