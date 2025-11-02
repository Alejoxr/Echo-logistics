import { Repository } from "typeorm";
import { AppDataSource } from "../config/data_base";
import { UserPort } from "../../domain/UserPort";
import { UserInterface } from "../../domain/UserInterface";
import { usuarios } from "../entities/UserEntity";
import { object } from "joi";

export class UserAdapter implements UserPort{
    private userRepository: Repository <usuarios>
    constructor (){
        this.userRepository = AppDataSource.getRepository(usuarios)

    }
    // Transforma la entidad de modelo de dominio(interface.ts)
    private toDomain (user:usuarios):UserInterface{
        return{
            id: user.id_usuario,
            nombre_user: user.nombre,
            email_user:user.email,
            rol_user:user.rol,
            contra_user:user.contraseña,
            id_doc:user.id_documento,
            estatus_user:user.estadoBD
        }
    }
    private toEntity(user:Omit<UserInterface,"id">):usuarios{
        const userEntity =  new usuarios();
        userEntity.nombre = user.nombre_user;
        userEntity.email = user.email_user;
        userEntity.rol = user.rol_user;
        userEntity.contraseña = user.contra_user;
        userEntity.id_documento = user.id_doc;
        userEntity.estadoBD = user.estatus_user;
        return userEntity;

    }

    // crear nuevo usuario

    async createUser(user: Omit<UserInterface, "id">): Promise<number> {
        try {
            const newUser = this.toEntity(user);
            const saveUser = await this.userRepository.save(newUser);
            return saveUser.id_usuario;
        } catch (error) {
            console.error("Error al crear el usuario",error);
            throw new Error("Error al crear el usuario")
        }
    }
    async getUserById(id: number): Promise<UserInterface | null> {
       try {
        const user = await this.userRepository.findOne({where: {id_usuario:id}});
        return user ? this.toDomain(user):null;
       } catch (error) {
        console.error("Error al buscar el id del usuario:",error);
        throw new Error("Error al buscar el usuario");
       }
    }
    async getUserByEmail(email: string): Promise<UserInterface | null> {
       try {
        const user = await this.userRepository.findOne({where: {email:email}});
        return user ? this.toDomain(user):null;
       } catch (error) {
        console.error("Error al buscar el email del usuario:",error);
        throw new Error("Error al buscar por email");
       }
    }
    async getAllUsers(): Promise<UserInterface[]> {
        try {
            const allUsers = await this.userRepository.find();
            return allUsers.map(this.toDomain);
        } catch (error) {
            console.error("Error en datos:",error);
            throw new Error("Error al buscar usuarios");
        }
    }
    async updateUser(id: number, user: Partial<UserInterface>): Promise<boolean> {
        try {
            const existUser = await this.userRepository.findOne({where: {id_usuario:id}});
            if(!existUser) return false;
            //Busqueda de email sino existe, si mandaron un email diferente para actualizar hay que verificar que no exista
            //actualizo solo los campos enviados
           Object.assign(existUser,{
               nombre: user.nombre_user ?? existUser.nombre,
               email: user.email_user ?? existUser.email,
               rol: user.rol_user ?? existUser.contraseña,
               contraseña: user.contra_user ?? existUser.estadoBD,
               id_documento:user.id_doc ?? existUser.estadoBD,
               estadoBD:user.estatus_user ?? existUser.estadoBD,
           });
           await this.userRepository.save(existUser);
           return true;
          } catch (error) {
           console.error("Error en datos:",error);
           throw new Error("Error al actualizar los datos del usuario");
          }
        
        
    }
    async deleteUser(id: number): Promise<boolean> {
        try {
            const existUser = await this.userRepository.findOne({where: {id_usuario:id}});
            if(!existUser) return false;
            //Actualizamos solo el estatus a 0 que es dado de baja
           Object.assign(existUser,{
            estadoBD:0
           });
           await this.userRepository.save(existUser);
           return true;
           
          } catch (error) {
           console.error("Error en datos:",error);
           throw new Error("Error al dar de baja el usuario");
           
          }
        
    }

}

    

   
