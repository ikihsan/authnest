import { Body, Controller , Get, Param, Post, Req, Put, Delete} from "@nestjs/common";
import { UserService } from "./user.service";
import { CreateUserDto } from "./dto/create-user";
import { UpdateUserDto } from "./dto/update-user";



@Controller('user')
export class UserController {
    constructor(private readonly userService : UserService) {}
    @Get()
    async getAllUsers() {
        const users = await this.userService.veiwAllUsers();
        return {
            status: 200,
            message: 'All users retrieved successfully',
            data: users
        }
    }
    @Post('/adduser')
    async createUser(@Body() newuser: CreateUserDto , @Req() req: Request) {
        const adduser = await this.userService.createUser(newuser);
        return {
            status: 200,
            message: 'User added successfully',
            data: adduser,
        }
    }

    @Put('/updateuser/:userId')
    async updateuser(@Body() updateUser: UpdateUserDto, @Req() req: Request, @Param('userId') userId :number) { 
        const updatedUser = await this.userService.updateUser(userId, updateUser);
        return {
            status: 200,
            message: 'User updated',
            data: updatedUser,
        }
    }

    @Delete('/deleteuser/:userId')
    async deleteUser(@Param('userId') userId :number){
        const deletedUser = await this.userService.deleteUser(userId);
        return {
            status :200,
            message : "deleted Successfully",
            data: deletedUser
        }
    }
    @Post('/restoreuser/:userId')
    async restoreUser(@Param('userId') userId :number){
        const restuser = await this.userService.restoreUser(userId);
        return {
            status: 200,
            message: 'User restored successfully',
            data: restuser,
        }

    }
    
}