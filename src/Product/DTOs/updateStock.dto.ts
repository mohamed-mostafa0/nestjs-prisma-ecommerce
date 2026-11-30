import { IsEnum, IsInt, Min } from "class-validator";

export enum StockOperation {
    INCREASE = "increase",
    DECREASE = "decrease"
}

export class UpdateStockDto {
    @IsEnum(StockOperation)
    operation: StockOperation;

    @IsInt()
    @Min(1)
    quantity: number;
}