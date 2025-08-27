import type { OverlayType, OverlayProperties } from "@/pages/photo-editor";
import { generateOverlay } from "./overlay-generator";

export function drawImageOnCanvas(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number
) {
  // Calculate aspect ratio to fit image in canvas
  const aspectRatio = image.width / image.height;
  const canvasAspectRatio = canvasWidth / canvasHeight;

  let drawWidth = canvasWidth;
  let drawHeight = canvasHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (aspectRatio > canvasAspectRatio) {
    // Image is wider than canvas
    drawHeight = canvasWidth / aspectRatio;
    offsetY = (canvasHeight - drawHeight) / 2;
  } else {
    // Image is taller than canvas
    drawWidth = canvasHeight * aspectRatio;
    offsetX = (canvasWidth - drawWidth) / 2;
  }

  ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
}

export function drawOverlayOnCanvas(
  ctx: CanvasRenderingContext2D,
  overlay: OverlayType,
  properties: OverlayProperties,
  canvasWidth: number,
  canvasHeight: number
) {
  ctx.save();

  // Calculate position
  const x = (properties.x / 100) * canvasWidth;
  const y = (properties.y / 100) * canvasHeight;

  // Apply transformations
  ctx.translate(x, y);
  ctx.rotate((properties.rotation * Math.PI) / 180);
  
  // Apply flip transformations
  const scaleX = (properties.scale / 100) * (properties.flipHorizontal ? -1 : 1);
  const scaleY = (properties.scale / 100) * (properties.flipVertical ? -1 : 1);
  ctx.scale(scaleX, scaleY);

  // Generate and draw overlay
  generateOverlay(ctx, overlay, canvasWidth, canvasHeight);

  ctx.restore();
}

export function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.width, height: img.height });
    };
    img.src = URL.createObjectURL(file);
  });
}
