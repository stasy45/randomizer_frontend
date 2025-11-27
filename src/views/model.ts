import { createEffect, createEvent, restore, sample } from "effector";
import { service } from "@/api/service";


export const formSubmit = createEvent<{ to: number, count: number }>();

const loadRandomFx = createEffect(service.getRandom);

export const $list = restore(loadRandomFx, null);
export const $isLoading = loadRandomFx.pending;

sample({
  clock: formSubmit,
  fn: state => {
    return {
      to: Number(state.to),
      count: Number(state.count)
    }
  },
  target: loadRandomFx
})