import { createParamDecorator, ExecutionContext, InternalServerErrorException } from "@nestjs/common";

export const GetUser = createParamDecorator(
(data,context:ExecutionContext) =>{
    console.log("🚀 ~ data:", data)
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    if(!user) throw new  InternalServerErrorException(`User not found in request`); // This should be a custom exception
    return (!data ) ? user : user[data]; 
}
)