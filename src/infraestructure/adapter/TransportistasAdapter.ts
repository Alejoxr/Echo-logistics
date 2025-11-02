import { Repository } from "typeorm";
import { AppDataSource } from "../config/data_base";
import { TransportistasPort } from "../../domain/TransportistasPort";
import { TransportistasInterface } from "../../domain/TransportistasInterface";
import { transportistas } from "../entities/TransportistasEntity";
import { object } from "joi";


export class TransportistasAdapter implements TransportistasPort{
    private TransportistasRepository: Repository <transportistas>
    constructor (){
        this.TransportistasRepository = AppDataSource.getRepository(transportistas)
    }
    
    // Transforma la entidad de modelo de dominio(interface.ts)
    private toDomain (tras:transportistas):TransportistasInterface{
        return{
            id: tras.id_transportista,
            nombre_transportista: tras.nombre,
            telefono: tras.telefono,
            email_transportista: tras.email,
            empresa:tras.empresa,
            licencia_conduccion: tras.licencia_conduccion,
            estadoBD: tras.estadoBD,
        }
    }
    private toEntity(tras:Omit<TransportistasInterface,"id">):transportistas{
        const transportistasEntity = new transportistas();
        transportistasEntity.telefono = tras.telefono;
        transportistasEntity.nombre = tras.nombre_transportista;
        transportistasEntity.email = tras.email_transportista;
        transportistasEntity.empresa = tras.empresa;
        transportistasEntity.licencia_conduccion = tras.licencia_conduccion;
        transportistasEntity.estadoBD = tras.estadoBD;
        ;
        return transportistasEntity;

    }
        
    async createTransportista(tras: Omit<TransportistasInterface, "id">): Promise<number> {
        try {
            const newTransportistas = this.toEntity(tras);
            const saveTransportistas = await this.TransportistasRepository.save(newTransportistas);
            return saveTransportistas.id_transportista;
        } catch (error) {
            console.error("Error al crear el transportista",error);
            throw new Error("Error al crear el transportista")
        }
    }
        async getTransportistaById(id: number): Promise<TransportistasInterface | null> {
           try {
            const tras = await this.TransportistasRepository.findOne({where: {id_transportista:id}});
            return tras ? this.toDomain(tras):null;
           } catch (error) {
            console.error("Error al buscar el id del transportista:",error);
            throw new Error("Error al buscar el transportista");
           }
        }
        async getTransportistaByLc(licencia_conduccion: string): Promise<TransportistasInterface | null> {
            try {
             const tras = await this.TransportistasRepository.findOne({where: {licencia_conduccion:licencia_conduccion}});
             return tras ? this.toDomain(tras):null;
            } catch (error) {
             console.error("Error al buscar la licencia del transportista:",error);
             throw new Error("Error al buscar la licencia transportista");
            }
         }
        async getTransportistaByEmail(email: string): Promise<TransportistasInterface | null> {
               try {
                const tras = await this.TransportistasRepository.findOne({where: {email:email}});
                return tras ? this.toDomain(tras):null;
               } catch (error) {
                console.error("Error al buscar el email del transportista:",error);
                throw new Error("Error al buscar por email");
               }
            }
            async getAllTransportista(): Promise<TransportistasInterface[]> {
                try {
                    const AllTransportista = await this.TransportistasRepository.find();
                    return AllTransportista.map(this.toDomain);
                } catch (error) {
                    console.error("Error en datos:",error);
                    throw new Error("Error al buscar transportista");
                }
            }
            async updateTransportista(id: number, tras: Partial<TransportistasInterface >): Promise<boolean> {
                    try {
                        const existTransportista = await this.TransportistasRepository.findOne({where: {id_transportista:id}});
                        if(!existTransportista) return false;
                        //Busqueda de email sino existe, si mandaron un email diferente para actualizar hay que verificar que no exista
                        //actualizo solo los campos enviados
                       Object.assign(existTransportista,{
                           nombre_transportista: tras.nombre_transportista ?? existTransportista.nombre,
                           telefono: tras.telefono ?? existTransportista.telefono,
                           email: tras.email_transportista ?? existTransportista.email,
                           empresa: tras.empresa ?? existTransportista.empresa,
                           licencia_conduccion: tras.licencia_conduccion ?? existTransportista.licencia_conduccion,
                           estadoBD: tras.estadoBD ?? existTransportista.estadoBD

                       });
                       await this.TransportistasRepository.save(existTransportista);
                       return true;
                      } catch (error) {
                       console.error("Error en datos:",error);
                       throw new Error("Error al actualizar los datos del transportista");
                      }
                    
                    
                }
                async deleteTransportista(id: number): Promise<boolean> {
                    try {
                        const existTransportista = await this.TransportistasRepository.findOne({where: {id_transportista:id}});
                        if(!existTransportista) return false;
                        //Actualizamos solo el estatus a 0 que es dado de baja
                       Object.assign(existTransportista,{
                        estadoBD:0
                       });
                       await this.TransportistasRepository.save(existTransportista);
                       return true;
                       
                      } catch (error) {
                       console.error("Error en datos:",error);
                       throw new Error("Error al dar de baja el transportista");
                       
                      }
                    
                }
            
            }
            
    