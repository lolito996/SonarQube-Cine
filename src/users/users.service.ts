import { BadRequestException, Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginationDto } from 'src/commons/dto/pagination.dto';
import { isUUID } from 'class-validator';

@Injectable()
export class UsersService {
  private readonly logger = new Logger('UsersService');

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly dataSource: DataSource,
  ) {}

  async create(createUserDto: CreateUserDto) {
    try {
      const user = this.userRepository.create(createUserDto);
      await this.userRepository.save(user);
      return user;
    } catch (error) {
      this.logger.error(error);
      this.handleExceptions(error);
    }
  }

  async findAll(paginationDto: PaginationDto) {
    try {
      const { limit, offset } = paginationDto;
      const users = await this.userRepository.find({
        take: limit,
        skip: offset,
      });
      return users;
    } catch (error) {
      throw new InternalServerErrorException('Error fetching users');
    }
  }

  async findOne(term: string) {
    let user: User | null;

    if (isUUID(term)) {
      // Buscar por ID si el término es un UUID
      user = await this.userRepository.findOneBy({ id: term });
    } else {
      // Crear un query builder para buscar por otros campos
      const queryBuilder = this.userRepository.createQueryBuilder('user');
      user = await queryBuilder
        .where('UPPER(user.cedula) = :cedula OR LOWER(user.nickname) = :nickname', {
          cedula: term.toUpperCase(),
          nickname: term.toLowerCase(),
        })
        .getOne();
    }

    if (!user) {
      throw new NotFoundException(`User with term ${term} not found`);
    }

    return user;
  }

  async update(cedula: string, updateUserDto: UpdateUserDto) {
    const user = await this.userRepository.preload({
      cedula,
      ...updateUserDto,
    });

    if (!user) {
      throw new NotFoundException(`User with cedula ${cedula} not found`);
    }

    try {
      await this.userRepository.save(user);
      return this.findOne(cedula);
    } catch (error) {
      this.handleExceptions(error);
    }
  }

  async remove(cedula: string) {
    const user = await this.findOne(cedula);
    if (!user) {
      throw new NotFoundException(`User with cedula ${cedula} not found`);
    }
    await this.userRepository.remove(user);
  }

  private handleExceptions(error: any) {
    if (error.code === '23505') {
      throw new BadRequestException(error.detail);
    }

    this.logger.error(error);
    throw new InternalServerErrorException('Unexpected error, check server logs');
  }
}
