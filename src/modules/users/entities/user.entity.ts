import { Exclude } from 'class-transformer';
import { Column, Entity, Index } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';

@Entity({ name: 'users' })
export class User extends BaseEntity {
  @Column({ name: 'name', type: 'varchar', length: 120 })
  name!: string;

  @Index({ unique: true })
  @Column({ name: 'email', type: 'varchar', length: 190 })
  email!: string;

  @Exclude()
  @Column({ name: 'password', type: 'varchar', length: 255 })
  password!: string;

  @Exclude()
  @Column({
    name: 'refresh_token',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  refreshToken!: string | null;
}
