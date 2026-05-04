import { Injectable, OnModuleInit } from '@nestjs/common';
import { UsersService } from './users.service';
import { Role } from './role.enum';

@Injectable()
export class AdminSeed implements OnModuleInit {
  constructor(private usersService: UsersService) {}

  async onModuleInit() {
    try {
      const existing = await this.usersService.findOneByUsername('admin');
      if (!existing) {
        await this.usersService.create({ nombre: 'Administrator', username: 'admin', password: 'admin123' }, Role.ADMIN);
        // eslint-disable-next-line no-console
        console.log('Default admin created: admin');
      }
    } catch (err) {
      // ignore errors during seeding
    }
  }
}
