import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { Admin } from './admin.entity';
import { CreateAdminDto } from './dto/create-admin.dto';

@Injectable()
export class AdminsService {
  constructor(
    @InjectRepository(Admin)
    private readonly adminRepository: Repository<Admin>,
  ) {}

  async create(dto: CreateAdminDto): Promise<Omit<Admin, 'passwordHash'>> {
    const existing = await this.adminRepository.findOne({ where: { email: dto.email } });
    if (existing) throw new BadRequestException('Admin email already exists');

    const admin = this.adminRepository.create({
      email: dto.email,
      name: dto.name,
      passwordHash: await bcrypt.hash(dto.password, 10),
    });

    const saved = await this.adminRepository.save(admin);
    const { passwordHash, ...safeAdmin } = saved;
    return safeAdmin;
  }

  findByEmail(email: string): Promise<Admin | null> {
    return this.adminRepository.findOne({ where: { email } });
  }

  async findAll(): Promise<Array<Omit<Admin, 'passwordHash'>>> {
    const admins = await this.adminRepository.find();
    return admins.map(({ passwordHash, ...admin }) => admin);
  }
}
