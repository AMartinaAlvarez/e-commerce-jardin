import { IProduct } from "@/types/types";

export interface Order {
    id: number,
    product?: IProduct[],
    products?: IProduct[],
    date:string,
    status: string,

}