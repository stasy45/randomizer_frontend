import { Send } from "@/api/models/model";


export interface Service {
  getRandom(payload: Send): Promise<Array<number>>
}