import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { documentos } from "./DocumentosEntity";

@Entity()  //inyecta la entidad a la base de datos
export class usuarios{

    @PrimaryGeneratedColumn()
    id_usuario!: number;
    
    @Column({type: 'varchar', length: 100})
    nombre!: string;

    @Column({type: 'varchar', length: 100, unique: true})
    email!: string;

    @Column({type: 'varchar', length: 50})
    rol!: string;

    @Column({type: 'varchar', length: 255})
    contraseña!: string;

    @ManyToOne(() => documentos) // Relación Many-to-One
    @JoinColumn({ name: 'id_documento' }) // Clave foránea

    documentos!: documentos;
    @Column({type: 'int'})  
    id_documento!: number;

    @Column({type: 'int',default: 1 })
    estadoBD!: number;
    

}