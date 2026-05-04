import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { UpdateUserDto } from './dto/update-user.dto';
import { Role } from './role.enum';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto, role: Role = Role.USER) {
    const existing = await this.usersRepository.findOne({
      where: { username: createUserDto.username },
    });
    if (existing) throw new ConflictException('Username already exists');

    const hashed = await bcrypt.hash(createUserDto.password, 10);
    const user = this.usersRepository.create({
      nombre: createUserDto.nombre,
      username: createUserDto.username,
      password: hashed,
      role,
    });
    return this.usersRepository.save(user);
  }

  findAll() {
    return this.usersRepository.find();
  }

  async findOneByUsername(username: string) {
    return this.usersRepository.findOne({ where: { username } });
  }

  async findOne(id: number) {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async update(id: number, update: UpdateUserDto) {
    const user = await this.findOne(id);
    if (update.password) {
      update.password = await bcrypt.hash(update.password, 10);
    }
    Object.assign(user, update);
    return this.usersRepository.save(user);
  }

  async remove(id: number) {
    const user = await this.findOne(id);
    return this.usersRepository.remove(user);
  }

  async makeAdmin(id: number) {
    const user = await this.findOne(id);
    user.role = Role.ADMIN;
    return this.usersRepository.save(user);
  }
}
