import { Repository } from "typeorm";
import { Between } from "typeorm";
import { CargasInterface } from "../../domain/CargasInterface";
import { CargasPort } from "../../domain/CargasPort";
import { cargas } from "../entities/CargasEntity";
import { AppDataSource } from "../config/data_base";
import e from "express";

export class CargasAdapter implements CargasPort{
    private cargaRepository: Repository <cargas>
    constructor(){
        this.cargaRepository = AppDataSource.getRepository(cargas)
    }

    // Transforma la entidad de modelo de dominio(interface.ts)

    private toDomain (carga:cargas):CargasInterface{
        return{
            id: carga.id_carga,
            cod_cliente: carga.id_cliente,
            cod_transportista: carga.id_transportista,
            origen: carga.origen,
            destino: carga.destino,
            fecha_carga: carga.fecha_carga,
            fecha_envio: carga.fecha_entrega,
            est_carga: carga.estado_carga,
            valor: carga.costo_envio,
            obs: carga.observaciones,
            estado: carga.estadoBD
        }

    }
    private toEntity (carga:Omit<CargasInterface,"id">):cargas{
        const CargasEntity =  new cargas();
        CargasEntity.id_cliente = carga.cod_cliente;
        CargasEntity.id_transportista = carga.cod_cliente;
        CargasEntity.origen = carga.origen;
        CargasEntity.destino = carga.destino;
        CargasEntity.fecha_carga = carga.fecha_carga;
        CargasEntity.fecha_entrega = carga.fecha_envio;
        CargasEntity.estado_carga = carga.est_carga;
        CargasEntity.costo_envio = carga.valor;
        CargasEntity.observaciones = carga.obs;
        CargasEntity.estadoBD = carga.estado;
        return CargasEntity;

    }


    async createCarga(carga: Omit<CargasInterface, "id">): Promise<number> {
        try {
            const newCarga = this.toEntity(carga);
            const saveCarga = await this.cargaRepository.save(newCarga);
            return saveCarga.id_carga;
        } catch (error) {
            console.error("Error al crear la carga",error);
            throw new Error("Error al crear el usuario")
        }
    }
    async getCargaById(id: number): Promise<CargasInterface | null> {
        try{
            const carga = await this.cargaRepository.findOne({ where: { id_carga: id } });
            return carga ? this.toDomain(carga) : null;
        }catch(error){
            console.error("Error al buscar el id de la carga")
            throw new Error("Error al buscar por id");
        }
    }

   async getAllCargas(): Promise<CargasInterface[]> {
        try{
            const allCargas = await this.cargaRepository.find();
            return allCargas.map(this.toDomain);
        }catch(error){
            console.error("Error en datos:",error);
        }
        throw new Error("Error al buscar usuarios");
    }
    async getCargasByEstadoCarga(est_carga: string): Promise<CargasInterface[]> {
        const cargas = await this.cargaRepository.find({ where: { estado_carga: est_carga } });
        return cargas.map(this.toDomain);
    }
    async getCargasByEstado(estado: number): Promise<CargasInterface[]> {
        const cargas = await this.cargaRepository.find({ where: { estadoBD: estado } });
        return cargas.map(this.toDomain);
    }
    async getCargasByFechaRango(fechaInicio: Date, fechaFin: Date): Promise<CargasInterface[]> {
        try {
            const cargas = await this.cargaRepository.find({where: {fecha_carga: Between(fechaInicio, fechaFin),},
            });
            return cargas.map(this.toDomain); 
        } catch (error) {   
            console.error("Error al obtener cargas por rango de fechas", error);
            throw new Error("Error al buscar cargas por rango de fechas");
            
        }
       
    }
    
    async updateCarga(id: number, carga: Partial<CargasInterface>): Promise<boolean> {
        try {
            const existCarga = await this.cargaRepository.findOne({where: {id_carga: id }});
            if(!existCarga) return false 
            
           Object.assign(existCarga,{
            id_cliente: carga.cod_cliente ?? existCarga.id_cliente,
            id_transportista: carga.cod_transportista ?? existCarga.id_transportista,
            origen:carga.origen ?? existCarga.origen,
            destino:carga.destino ?? existCarga.destino,
            fecha_carga:carga.fecha_carga ?? existCarga.fecha_carga,
            fecha_envio:carga.fecha_envio ?? existCarga.fecha_entrega,
            estado_carga:carga.est_carga?? existCarga.estado_carga,
            costo_envio:carga.valor ?? existCarga.costo_envio,
            observaciones:carga.obs ?? existCarga.observaciones,
            estadoBD:carga.estado ?? existCarga.estadoBD,

           });
           await this.cargaRepository.save(existCarga);
           console.log("Carga después de guardar en DB:", await this.cargaRepository.findOne({ where: { id_carga: id } }));
           return true;
          } catch (error) {
           console.error("Error en datos:",error);
           throw new Error("Error al actualizar los datos del usuario");
          }
    }
    async deleteCarga(id: number): Promise<boolean> {
        try {
            const existCarga = await this.cargaRepository.findOne({where: {id_carga: id }});
            if(!existCarga) return false;
            //Actualizamos solo el estatus a 0 que es dado de baja
           Object.assign(existCarga,{
            estadoBD:0
           });
           await this.cargaRepository.save(existCarga);
           return true;
           
          } catch (error) {
           console.error("Error en datos:",error);
           throw new Error("Error al dar de baja el usuario");
           
          }
    }

}