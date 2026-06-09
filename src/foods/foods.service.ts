import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFoodDto } from './dto/create-food.dto';
import { UpdateFoodDto } from './dto/update-food.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Food } from './entities/food.entity';
import { Repository } from 'typeorm';

@Injectable()
export class FoodsService {
  constructor(
    @InjectRepository(Food)
    private foodRepository: Repository<Food>,
  ){}

 
  async create(createFoodDto: CreateFoodDto) {
    const food = this.foodRepository.create(createFoodDto);
    return await this.foodRepository.save(food);
  }


  async findAll(){
    const foods = await this.foodRepository.find();
    return foods;
  }


  async findOne(id: number) {
    const food = await this.foodRepository.findOneBy({ id });
    
    if (!food) {
      throw new NotFoundException(`No se encontró la comida con el ID:${id} proporcionado`);
    }

    return food;
  }

  
  async update(id: number, updateFoodDto: UpdateFoodDto) {
    
    await this.findOne(id); 
    
    
    await this.foodRepository.update(id, updateFoodDto);
    
   
    return this.findOne(id);
  }

 
  async remove(id: number) {

    const food = await this.findOne(id);
    
   
    await this.foodRepository.remove(food);
    
    return { message: `La comida con el #${id} fue eliminada correctamente` };
  }
}