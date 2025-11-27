import { Service } from "@/api/service/types.ts";
import { http } from "@/api/http.ts";
import { Send } from "@/api/models/model.ts";


export const service: Service = {
  getRandom: async (payload) => {
    const response = await http.post<Send, Array<number>>('random', payload);
    return response.data
  }
}