import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './entities/admin.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

  constructor(
    @InjectRepository(Admin)
    private repo: Repository<Admin>,
    private jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {

    const admin = await this.repo.findOne({ where: { email } });

    if (!admin) throw new UnauthorizedException('Invalid email');

    const match = await bcrypt.compare(password, admin.password);

    if (!match) throw new UnauthorizedException('Wrong password');

    const token = this.jwtService.sign({ id: admin.id, email });

    return { token };
  }

  async register(email: string, password: string) {

  const existing = await this.repo.findOne({ where: { email } });
  if (existing) throw new Error("Admin already exists");

  const hashed = await bcrypt.hash(password, 10);

  const admin = this.repo.create({
    email,
    password: hashed,
  });

  await this.repo.save(admin);

  return { message: "Admin registered successfully" };
}


}
