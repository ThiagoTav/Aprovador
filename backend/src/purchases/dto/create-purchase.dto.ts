import { IsString, IsArray, ValidateNested, IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

class CreateSubItemDto {
  @IsString()
  descricao: string;

  @IsNumber()
  valor: number;
}

class CreateItemDto {
  @IsString()
  descricao: string;

  @IsNumber()
  valor: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSubItemDto)
  subitems?: CreateSubItemDto[];
}

export class CreatePurchaseDto {
  @IsString()
  descricao: string;

  @IsOptional()
  @IsString()
  status?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateItemDto)
  items: CreateItemDto[];
}