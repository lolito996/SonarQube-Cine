import { BeforeInsert, BeforeUpdate, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid') 
    id: string;

    @Column({
        type: 'text',
        unique: true 
    })
    cedula: string;

    @Column('text')
    name: string;

    @Column({
        type: 'text',
        unique: true
    })
    email: string;

    @Column({
        type: 'text',
        unique: true,
        nullable: true
    })
    nickname: string;

    @Column({
        type: 'text',
        default: 'regular' 
    })
    role: string;

    @Column({
        type: 'text',
        select: false
    })
    password?: string;
    
    isActive: any;

    @BeforeInsert()
    checkNicknameInsert() {
        if (!this.nickname) {
            this.nickname = this.name;
        }
        this.nickname = this.nickname
            .toLocaleLowerCase()
            .replaceAll(' ', '_');
    }

    @BeforeUpdate()
    checkNicknameUpdate() {
        if (!this.nickname) {
            this.nickname = this.name;
        }
        this.nickname = this.nickname
            .toLocaleLowerCase()
            .replaceAll(' ', '_');
    }
}