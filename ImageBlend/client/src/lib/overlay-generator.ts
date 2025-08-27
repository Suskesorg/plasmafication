import type { OverlayType } from "@/pages/photo-editor";

export function generateOverlay(
  ctx: CanvasRenderingContext2D,
  overlay: OverlayType,
  canvasWidth: number,
  canvasHeight: number
) {
  const green400 = '#6DB0A0';
  const green700 = '#2F6558';

  switch (overlay.type) {
    case 'image':
      drawImage(ctx, overlay.data);
      break;
    case 'frame':
      drawFrame(ctx, overlay.data, green400, canvasWidth, canvasHeight);
      break;
    case 'text':
      drawText(ctx, overlay.data, green700);
      break;
    case 'shape':
      drawShape(ctx, overlay.data, green400);
      break;
    case 'decoration':
      drawDecoration(ctx, overlay.data, green400);
      break;
  }
}

function drawImage(ctx: CanvasRenderingContext2D, data: any) {
  // For image overlays, we need to handle this differently
  // The image should be preloaded and passed as HTMLImageElement
  if (data.imageElement) {
    const img = data.imageElement;
    const size = Math.max(data.width || 100, data.height || 100);
    const aspectRatio = img.width / img.height;
    let drawWidth = size;
    let drawHeight = size;
    
    if (aspectRatio > 1) {
      drawHeight = size / aspectRatio;
    } else {
      drawWidth = size * aspectRatio;
    }
    
    ctx.drawImage(img, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);
  }
}

function drawFrame(
  ctx: CanvasRenderingContext2D,
  data: any,
  color: string,
  canvasWidth: number,
  canvasHeight: number
) {
  const size = Math.min(canvasWidth, canvasHeight) * 0.3;
  const x = -size / 2;
  const y = -size / 2;

  ctx.strokeStyle = color;
  ctx.lineWidth = data.width || 4;

  switch (data.style) {
    case 'classic':
      ctx.strokeRect(x, y, size, size);
      break;
    case 'dashed':
      ctx.setLineDash([10, 5]);
      ctx.strokeRect(x, y, size, size);
      ctx.setLineDash([]);
      break;
    case 'circle':
      ctx.beginPath();
      ctx.arc(0, 0, size / 2, 0, 2 * Math.PI);
      ctx.stroke();
      break;
    case 'gradient':
      const gradient = ctx.createLinearGradient(x, y, x + size, y + size);
      gradient.addColorStop(0, color + '40');
      gradient.addColorStop(1, '#2F6558' + '40');
      ctx.fillStyle = gradient;
      ctx.fillRect(x, y, size, size);
      break;
  }
}

function drawText(ctx: CanvasRenderingContext2D, data: any, color: string) {
  ctx.fillStyle = color;
  ctx.font = `${data.style === 'bold' ? 'bold ' : ''}${data.size}px Inter`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  if (data.style === 'italic') {
    ctx.font = `italic ${data.size}px Inter`;
  }
  
  ctx.fillText(data.text, 0, 0);
}

function drawShape(ctx: CanvasRenderingContext2D, data: any, color: string) {
  const size = data.size;
  ctx.fillStyle = color;

  switch (data.shape) {
    case 'circle':
      ctx.beginPath();
      ctx.arc(0, 0, size / 2, 0, 2 * Math.PI);
      ctx.fill();
      break;
    case 'square':
      ctx.fillRect(-size / 2, -size / 2, size, size);
      break;
    case 'triangle':
      ctx.beginPath();
      ctx.moveTo(0, -size / 2);
      ctx.lineTo(-size / 2, size / 2);
      ctx.lineTo(size / 2, size / 2);
      ctx.closePath();
      ctx.fill();
      break;
    case 'diamond':
      ctx.beginPath();
      ctx.moveTo(0, -size / 2);
      ctx.lineTo(size / 2, 0);
      ctx.lineTo(0, size / 2);
      ctx.lineTo(-size / 2, 0);
      ctx.closePath();
      ctx.fill();
      break;
  }
}

function drawDecoration(ctx: CanvasRenderingContext2D, data: any, color: string) {
  const size = data.size;
  ctx.fillStyle = color;

  switch (data.icon) {
    case 'star':
      drawStar(ctx, 0, 0, size);
      break;
    case 'heart':
      drawHeart(ctx, 0, 0, size);
      break;
  }
}

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  const outerRadius = size / 2;
  const innerRadius = outerRadius * 0.4;
  const spikes = 5;

  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const angle = (i * Math.PI) / spikes;
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const pointX = x + Math.cos(angle) * radius;
    const pointY = y + Math.sin(angle) * radius;
    
    if (i === 0) {
      ctx.moveTo(pointX, pointY);
    } else {
      ctx.lineTo(pointX, pointY);
    }
  }
  ctx.closePath();
  ctx.fill();
}

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  const width = size;
  const height = size;

  ctx.beginPath();
  const topCurveHeight = height * 0.3;
  
  ctx.moveTo(x, y + topCurveHeight);
  
  // Left curve
  ctx.bezierCurveTo(
    x, y, 
    x - width / 2, y, 
    x - width / 2, y + topCurveHeight
  );
  
  ctx.bezierCurveTo(
    x - width / 2, y + (height + topCurveHeight) / 2, 
    x, y + (height + topCurveHeight) / 2, 
    x, y + height
  );
  
  ctx.bezierCurveTo(
    x, y + (height + topCurveHeight) / 2, 
    x + width / 2, y + (height + topCurveHeight) / 2, 
    x + width / 2, y + topCurveHeight
  );
  
  // Right curve
  ctx.bezierCurveTo(
    x + width / 2, y, 
    x, y, 
    x, y + topCurveHeight
  );
  
  ctx.closePath();
  ctx.fill();
}
