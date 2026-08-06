import type { CacheEvent } from "../types/events";
import type { AnimationStep } from "./animationTypes";

export async function playAnimation(
  event: CacheEvent,
  updateStep: (step: AnimationStep) => void
) {
  updateStep("START");

  await wait(150);

  updateStep("BANNER");

  await wait(350);

  updateStep("TERMINAL");

  await wait(350);

  updateStep("HIGHLIGHT");

  await wait(500);

  updateStep("MOVE");

  await wait(600);

  updateStep("STATS");

  await wait(250);

  updateStep("FINISH");
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}