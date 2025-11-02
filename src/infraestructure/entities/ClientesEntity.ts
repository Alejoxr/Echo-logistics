import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()  //inyecta la entidad a la base de datos
export class clientes{

    @PrimaryGeneratedColumn()
    id_cliente!: number;
    
    @Column({type: 'varchar', length: 100})
    nombre!: string;

    @Column({type: 'varchar', length: 20, unique: true})
    telefono!: string;

    @Column({type: 'varchar', length: 100, unique: true})
    email!: string;

    @Column({type: 'varchar', length: 100})
    empresa!: string;

    @Column({type: 'text', nullable: true})
    direccion!: string;

    @Column({type: 'int'})
    estadoBD!: number;
}
