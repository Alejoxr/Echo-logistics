import { UserInterface } from "./UserInterface";

export interface UserPort{
    createUser(user:Omit<UserInterface,"id">): Promise<number>;
    getUserById(id:number): Promise<UserInterface | null>;
    getUserByEmail(email_user:string): Promise<UserInterface | null>;
    getAllUsers(): Promise<UserInterface[]>;//Arreglo de objetos de tipo user
    updateUser(id:number, user:Partial<UserInterface>): Promise<boolean>;
    deleteUser(id:number): Promise<boolean>;
}
