import { applyDecorators, SetMetadata, UseGuards } from "@nestjs/common";
import { ValidRoles } from "../enums/valid-roles.enum";
import { RoleProtected } from "./role-protected/role-protected.decorator";

export function Auth(...args: ValidRoles[]) {
    return applyDecorators(
        SetMetadata('roles', args),
        RoleProtected(...args)
    )
}