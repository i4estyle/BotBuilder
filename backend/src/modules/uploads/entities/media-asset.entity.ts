import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  Index,
} from 'typeorm';

@Entity('BB_MEDIA_ASSET')
@Index('UQ_MEDIA_ASSET_FILENAME', ['filename'], { unique: true })
@Index('IDX_MEDIA_ASSET_SHA256', ['sha256'])
export class MediaAsset {
  @PrimaryGeneratedColumn({
    name: 'ID',
  })
  id!: number;

  @Column({
    name: 'FILENAME',
    type: 'varchar',
    length: 120,
  })
  filename!: string;

  @Column({
    name: 'MIME_TYPE',
    type: 'varchar',
    length: 50,
  })
  mimeType!: string;

  @Column({
    name: 'SIZE',
    type: 'int',
  })
  size!: number;

  @Column({
    name: 'SHA256',
    type: 'varchar',
    length: 64,
  })
  sha256!: string;

  @Column({
    name: 'DATA',
    type: 'mediumblob',
  })
  data!: Buffer;

  @CreateDateColumn({
    name: 'CREATED_AT',
    type: 'timestamp',
  })
  createdAt!: Date;

  @UpdateDateColumn({
    name: 'UPDATED_AT',
    type: 'timestamp',
  })
  updatedAt!: Date;

  @DeleteDateColumn({
    name: 'DELETED_AT',
    type: 'timestamp',
    nullable: true,
  })
  deletedAt?: Date;
}
