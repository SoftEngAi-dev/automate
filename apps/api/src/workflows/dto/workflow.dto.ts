import { IsString, IsNotEmpty, IsObject } from 'class-validator';

export class CreateWorkflowDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsObject()
    @IsNotEmpty()
    definition: any;
}

export class UpdateWorkflowDto {
    @IsString()
    name?: string;

    @IsObject()
    definition?: any;
}
