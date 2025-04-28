import { Type } from "class-transformer";
import { IsOptional, IsPositive, isPositive, Min } from "class-validator"

export class PaginationDto{
    @IsOptional()
    @IsPositive()
    limit: number;

    @IsOptional()
    @Min(0)
    @Type(() => Number)
    offset: number;
}