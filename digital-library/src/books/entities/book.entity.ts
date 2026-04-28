import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('books')
export class Book {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar2', length: 255 })
  title!: string;

  @Column({ type: 'varchar2', length: 255 })
  author!: string;

  @Column({ type: 'number' })
  year!: number;

  @Column({ type: 'varchar2', length: 100, nullable: true })
  genre!: string;

  @CreateDateColumn()
  createdAt!: Date;
}