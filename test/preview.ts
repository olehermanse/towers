import { expect, test, vi } from "vitest";
import { RED } from "@olehermanse/utils/colors.js";
import * as Draw from "@olehermanse/utils/draw.js";
import { CanvasManager } from "../src/frontend/canvas_manager";

vi.mock("@olehermanse/utils/draw.js", () => ({
  circle: vi.fn(),
  line: vi.fn(),
  triangle: vi.fn(),
  text_bottom_right: vi.fn(),
}));

test("shows a red slash at the spawn exit and a price on a free tile", () => {
  const ctx = {} as CanvasRenderingContext2D;
  const manager = new CanvasManager(null, ctx);
  const game = manager.game;
  manager.update_preview(1, game.spawn.r, "Gun tower");
  manager.draw_preview(ctx);
  const num = expect.any(Number);
  expect(Draw.line).toHaveBeenCalledWith(ctx, num, num, num, num, RED, num);
  expect(Draw.text_bottom_right).not.toHaveBeenCalled();

  const { c, r } = game.find_empty_not_path();
  manager.update_preview(c, r, "Gun tower");
  manager.draw_preview(ctx);
  expect(Draw.line).toHaveBeenCalledOnce();
  expect(Draw.text_bottom_right).toHaveBeenCalledOnce();
});
