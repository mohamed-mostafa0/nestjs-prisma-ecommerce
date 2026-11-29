import { applyDecorators, createParamDecorator , ExecutionContext, SetMetadata, UseGuards} from "@nestjs/common";
import { AuthGuard } from "../Guards/auth.guard";
import { RolesGuard } from "../Guards/roles.guard";



export const AuthUser = createParamDecorator(
    
    (data, cxt:ExecutionContext)=>{
        const request = cxt.switchToHttp().getRequest()
        return request.user
     }
)

export const Roles = (roles: string[]) => {
//   console.log("Roles decorator ran with", roles)
  return SetMetadata("roles", roles)
}

export function Auth(roles:string[]){

    return applyDecorators(
        UseGuards(AuthGuard , RolesGuard),
        Roles(roles)
    )
}