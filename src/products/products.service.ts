/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from 'src/prisma.service';
import { PaginationDto } from 'src/common/dtos/pagination.dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService){}

  async create(createProductDto: CreateProductDto) {
    const product = await this.prisma.product.create({
      data: createProductDto,
    });

    return product;
  }

  async findAll(paginationDto: PaginationDto) {
    const { page = 1, limit = 10 } = paginationDto;
    const totalPages = await this.prisma.product.count({where: {available: true} });
    const lastPage = Math.ceil(totalPages / limit);

    const products = await this.prisma.product.findMany({
      skip: (page - 1) * limit,
      take: limit,
      where: {
        available: true
      }
    });

    return {
      data: products,
      meta: {
        total: totalPages,
        page: page,
        lasPage: lastPage,
      },
    };
  }

  async findOne(id: number) {

    const { id: __, ...data } = 

    const product = await this.prisma.product.findFirst({  
      where: { id, available: true }
    });

    if( !product ) {
      throw new NotFoundException(`Product with id: ${ id } not found`)
    }

    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {

    const { id:__, ...data } = updateProductDto;

    const product = await this.prisma.product.findUnique({
      where: { id: id },
    })

    if(!product){
      throw new NotFoundException(`Product with id: ${id} is not found`);
    }

    const updateProduct = await this.prisma.product.update({
      where: { id },
      data: data
    })

    return {
      message: `Product updated successfully`,
      updateProduct
    };
  }

  async remove(id: number) {
    
    await this.findOne(id)
    const product = await this.prisma.product.update({
      where: { id: id },
      data: {
        available: false
      }
    })
    return product;
  }
}
