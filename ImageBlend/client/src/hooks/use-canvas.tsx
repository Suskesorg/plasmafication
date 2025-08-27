import { useRef, useEffect, useCallback } from "react";
import { drawImageOnCanvas, drawOverlayOnCanvas } from "@/lib/canvas-utils";
import type { OverlayType, OverlayProperties } from "@/pages/photo-editor";

interface UseCanvasProps {
  uploadedImage: HTMLImageElement | null;
  selectedOverlay: OverlayType | null;
  overlayProperties: OverlayProperties;
}

export function useCanvas({ uploadedImage, selectedOverlay, overlayProperties }: UseCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw uploaded image if available
    if (uploadedImage) {
      drawImageOnCanvas(ctx, uploadedImage, canvas.width, canvas.height);
    }

    // Draw overlay if selected
    if (selectedOverlay && uploadedImage) {
      drawOverlayOnCanvas(ctx, selectedOverlay, overlayProperties, canvas.width, canvas.height);
    }
  }, [uploadedImage, selectedOverlay, overlayProperties]);

  const exportCanvas = useCallback((format: string, quality: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    const mimeType = format === 'jpeg' ? 'image/jpeg' : format === 'webp' ? 'image/webp' : 'image/png';
    const qualityValue = format === 'png' ? undefined : quality / 100;
    
    link.download = `edited-photo.${format === 'jpeg' ? 'jpg' : format}`;
    link.href = canvas.toDataURL(mimeType, qualityValue);
    link.click();
  }, []);

  const resetCanvas = useCallback(() => {
    redrawCanvas();
  }, [redrawCanvas]);

  const clearOverlay = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas and redraw only the base image
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (uploadedImage) {
      drawImageOnCanvas(ctx, uploadedImage, canvas.width, canvas.height);
    }
  }, [uploadedImage]);

  // Setup canvas dimensions and redraw when dependencies change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas size based on uploaded image dimensions (1:1 ratio)
    if (uploadedImage) {
      canvas.width = uploadedImage.naturalWidth;
      canvas.height = uploadedImage.naturalHeight;
    } else {
      // Default size when no image is loaded
      canvas.width = 800;
      canvas.height = 600;
    }
    
    redrawCanvas();
  }, [uploadedImage, selectedOverlay, overlayProperties, redrawCanvas]);

  return {
    canvasRef,
    redrawCanvas,
    exportCanvas,
    resetCanvas,
    clearOverlay
  };
}
