import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateUserDto } from "./dto/create-user";
import { UpdateUserDto } from "./dto/update-user";
@Injectable() 
export class UserService {
    constructor (private readonly prismaService: PrismaService) {}
    async veiwAllUsers() {
        return await this.prismaService.user.findMany({
                select: {
                  email: true,
                    name: true,
                    userId: true,
                    isdeleted: true,  
                }
        });
    }
    async createUser(newuser: CreateUserDto){
        return await this.prismaService.user.create({
            data: {
                name: newuser.name,
                email: newuser.email,
            }
        });
    }
    async updateUser(userId : number, updateUserDto: UpdateUserDto) {
        return await this.prismaService.user.update({
            where: { userId: Number(userId) },
            data: {
                name: updateUserDto.name,
                email: updateUserDto.email,
            }
        });
    }
    async deleteUser(userId : number){
        return await this.prismaService.user.update({
            where:{userId :Number(userId)},
            data :{
                 isdeleted : true,}
            });
    }
    async restoreUser(userId: number){
        return await this.prismaService.user.update({
            where: { userId: Number(userId) },
            data: {
                isdeleted : false,}

            
        });
    }
}