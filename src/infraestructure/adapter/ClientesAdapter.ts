import { Repository } from "typeorm";
import { AppDataSource } from "../config/data_base";
import { ClientPort } from "../../domain/ClientesPort";
import { ClientInterface } from "../../domain/ClientesInterface";
import { clientes } from "../entities/ClientesEntity";
import { object } from "joi";

export class ClientesAdapter implements ClientPort{
    private clientRepository: Repository <clientes>
    constructor (){
        this.clientRepository = AppDataSource.getRepository(clientes)

    }
    // Transforma la entidad de modelo de dominio(interface.ts)
    private toDomain (client:clientes):ClientInterface{
        return{
            id: client.id_cliente,
            nombre: client.nombre,
            telefono:client.telefono,
            email:client.email,
            empresa:client.empresa,
            direccion:client.direccion,
            estadoBD:client.estadoBD
        }
    }
    private toEntity(client:Omit<ClientInterface,"id">):clientes{
        const clientEntity =  new clientes();
        clientEntity.nombre = client.nombre;
        clientEntity.telefono = client.telefono; 
        clientEntity.email = client.email;
        clientEntity.empresa = client.empresa;
        clientEntity.direccion = client.direccion;
        clientEntity.estadoBD = client.estadoBD;
        return clientEntity;
    }


    async createClient(client: Omit<ClientInterface, "id">): Promise<number> {
            try {
                const newclient = this.toEntity(client);
                const saveclient = await this.clientRepository.save(newclient);
                return saveclient.id_cliente;
            } catch (error) {
                console.error("Error al crear el cliente",error);
                throw new Error("Error al crear el cliente")
            }
    }

    async getClientById(id: number): Promise<ClientInterface | null> {
            try {
                const client = await this.clientRepository.findOne({where: {id_cliente:id}});
                return client ? this.toDomain(client):null;
            } catch (error) {
                console.error("Error al buscar el id del cliente:",error);
                throw new Error("Error al buscar el cliente");
            }
    }

    async getClientByEmail(email: string): Promise<ClientInterface | null> {
            try {
                const client = await this.clientRepository.findOne({where: {email:email}});
                return client ? this.toDomain(client):null;
            } catch (error) {
                console.error("Error al buscar el email del cliente:", error);
                throw new Error("Error al buscar por email");
            }
    }

    async getAllClient(): Promise<ClientInterface[]> {
            try {
                const allClients = await this.clientRepository.find();
                return allClients.map(this.toDomain);
            } catch (error) {
                console.error("Error en datos:", error);
                throw new Error("Error al buscar clientes");
            }
    }

    async updateClient(id: number, client: Partial<ClientInterface>): Promise<boolean> {
        try{
            const existClient = await this.clientRepository.findOne({where: {id_cliente:id}});
            if(!existClient) return false;
            Object.assign(existClient,{
                nombre: client.nombre ?? existClient.nombre,
                telefono: client.telefono ?? existClient.telefono,
                email: client.email ?? existClient.email,
                empresa: client.empresa ?? existClient.empresa,
                direccion: client.direccion ?? existClient.direccion,
                estadoBD: client.estadoBD ?? existClient.estadoBD
            });
            await this.clientRepository.save(existClient);
            return true;
        }catch(error){
            console.error("Error en datos:", error);
            throw new Error("Error al actualizar el cliente");
        }  
    }
    
    async deleteClient(id: number): Promise<boolean> {
        try {
            const existClient = await this.clientRepository.findOne({where: {id_cliente:id}});
            if(!existClient) return false;
            //Actualizamos solo el estatus a 0 que es dado de baja
           Object.assign(existClient,{
            estadoBD:0
           });
           await this.clientRepository.save(existClient);
           return true;
           
          } catch (error) {
           console.error("Error en datos:",error);
           throw new Error("Error al dar de baja el cliente");      
          }   
    }
}

