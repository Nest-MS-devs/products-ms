/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
import { Type } from "class-transformer";
import { IsOptional, IsPositive, Min } from "class-validator";

export class PaginationDto {
    @IsPositive()
    @IsOptional()
    @Type(() => Number)
    @Min(1)
    page?:number = 1;

    @IsPositive()
    @IsOptional()
    @Type(() => Number)
    @Min(1)
    limit?:number = 10;
}