import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { initialData } from './data/seed.data';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async executeSeed() {
    await this.insertUsers();
    return 'Seed executed successfully';
  }

  private async insertUsers() {
    const users = initialData.users;

    for (const user of users) {
      const exists = await this.userRepository.findOneBy({ cedula: user.cedula });
      if (!exists) {
        const newUser = this.userRepository.create(user);
        await this.userRepository.save(newUser);
      }
    }
  }
}
