import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
@Entity('user')
export class MicroUserEntity {
  /**
   * 用户唯一ID（自增主键）
   */
  @PrimaryGeneratedColumn()
  user_id: number;
  /**
   * 用户名（必传）
   */
  @Column({ length: 50 })
  username: string;
  /**
   * 手机号（可选，支持国际号码）
   */
  @Column({ length: 20 })
  phone: string;
  /**
   * 邮箱（可选）
   */
  @Column({ length: 100 })
  email: string;
  /**
   * 用户状态（枚举）：-1=未识别，0=未知，1=已激活，2=未激活，3=已禁用
   */
  @Column({ type: 'tinyint', default: 0 })
  status: number;
  /**
   * 注册时间（默认当前时间）
   */
  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  create_time: Date;
  /**
   * 最后登录时间（未登录则为NULL）
   */
  @Column({ type: 'datetime', nullable: true })
  last_login_time: Date;
  /**
   * 扩展字段（存储角色、标签等键值对，JSON格式）
   */
  @Column({ type: 'json', nullable: true })
  extra: Record<string, any>;
}
