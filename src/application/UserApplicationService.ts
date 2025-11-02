import { UserInterface } from "../domain/UserInterface";
import { UserPort } from "../domain/UserPort";



export class UserApplicationService{
    private port :UserPort;
    constructor(port: UserPort){
        this.port = port;

    }
    
    async createUser(user: Omit<UserInterface, "id">): Promise<number> {
        const existingUser = await this.port.getUserByEmail(user.email_user);
        if (existingUser) {
          throw new Error("El email ya está registrado");
        }  
        return this.port.createUser(user);
      }
      async getUserById(id: number): Promise<UserInterface | null> {
          return await this.port.getUserById(id);
        }
        async getUserByEmail(email: string): Promise<UserInterface | null> {
          return await this.port.getUserByEmail(email);
        }
        async getAllUsers(): Promise<UserInterface[]> {
          return await this.port.getAllUsers();
      }
        async updateUser(id: number, user: Partial<UserInterface>): Promise<boolean> {
          const existingUser = await this.port.getUserById(id);
          if (!existingUser) {
            throw new Error("Usuario no encontrado");
          }
          if (user.email_user) {
            const emailTaken = await this.port.getUserByEmail(user.email_user);
            if (emailTaken && emailTaken.id !== id) {
              throw new Error("El email ya está en uso");
            }
          }    
          return this.port.updateUser(id, user);
        }
     
        async deleteUser(id: number): Promise<boolean> {
          return await this.port.deleteUser(id);
        }
 
}