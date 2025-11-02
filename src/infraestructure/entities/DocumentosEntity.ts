import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { usuarios } from "./UserEntity";
import { cargas } from "./CargasEntity";

@Entity()  //inyecta la entidad a la base de datos
export class documentos{
    
    @PrimaryGeneratedColumn()
    id_documento!: number;

    @ManyToOne(() => cargas) // Relación Many-to-One
    @JoinColumn({ name: 'id_carga' }) // Clave foránea
    cargas!: cargas;

    @Column({type: 'int'})
    id_carga!: number;
    
    @Column({type: 'varchar', length: 100})
    tipo_documento!: string;

    @Column({type: 'varchar', length: 255})
    archivo_url!: string;

    @Column({type: 'date'})
    fecha_subida!: Date;

    @Column({type: 'varchar', length: 50})
    estado_validacion!: string;

    @Column({type: 'int'})
    estadoBD!: number;
 
}

