import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()  //inyecta la entidad a la base de datos
export class transportistas{

    @PrimaryGeneratedColumn()
    id_transportista!: number;
    
    @Column({type: 'varchar', length: 100})
    nombre!: string;

    @Column({type: 'varchar', length: 20})
    telefono!: number;

    @Column({type: 'varchar', length: 100})
    email!: string;

    @Column({type: 'varchar', length: 100})
    empresa!: string;

    @Column({type: 'varchar', length: 50})
    licencia_conduccion!: string;

    @Column({type: 'int'})
    estadoBD!: number;

 
}
