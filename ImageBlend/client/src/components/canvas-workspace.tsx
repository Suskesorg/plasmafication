import { useEffect, useRef, useState } from "react";
import { Plus, Minus, Image } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { OverlayType, OverlayProperties } from "@/pages/photo-editor";

interface CanvasWorkspaceProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  uploadedImage: HTMLImageElement | null;
  selectedOverlay: OverlayType | null;
  overlayProperties: OverlayProperties;
  onPropertyChange: (property: keyof OverlayProperties, value: number) => void;
}

export default function CanvasWorkspace({
  canvasRef,
  uploadedImage,
  selectedOverlay,
  overlayProperties,
  onPropertyChange
}: CanvasWorkspaceProps) {
  const [zoom, setZoom] = useState(100);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 25, 200));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 25, 50));
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!selectedOverlay || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setIsDragging(true);
    dragStartRef.current = { x: x - overlayProperties.x, y: y - overlayProperties.y };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging || !selectedOverlay || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    const newX = Math.max(0, Math.min(100, x - dragStartRef.current.x));
    const newY = Math.max(0, Math.min(100, y - dragStartRef.current.y));
    
    onPropertyChange('x', newX);
    onPropertyChange('y', newY);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      const handleGlobalMouseUp = () => setIsDragging(false);
      document.addEventListener('mouseup', handleGlobalMouseUp);
      return () => document.removeEventListener('mouseup', handleGlobalMouseUp);
    }
  }, [isDragging]);

  return (
    <Card className="bg-white border-green-400/20 h-full flex flex-col">
      <div className="p-4 border-b border-green-400/20">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-green-950">Canvas</h2>
          <div className="flex items-center space-x-2 text-sm text-green-700">
            <span>Zoom:</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleZoomOut}
              className="w-8 h-8 p-0 hover:bg-green-400/10"
            >
              <Minus size={12} />
            </Button>
            <span className="w-12 text-center">{zoom}%</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleZoomIn}
              className="w-8 h-8 p-0 hover:bg-green-400/10"
            >
              <Plus size={12} />
            </Button>
          </div>
        </div>
      </div>
      <CardContent className="flex-1 p-6 overflow-hidden">
        <div className="w-full h-full bg-gray-100 rounded-lg relative overflow-hidden flex items-center justify-center" 
             style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden max-w-full max-h-full">
            <canvas
              ref={canvasRef}
              className="max-w-full max-h-full cursor-pointer block"
              style={{ 
                transform: `scale(${zoom / 100})`, 
                transformOrigin: 'center',
                objectFit: 'contain'
              }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
            />
            
            {!uploadedImage && (
              <div className="absolute inset-0 flex items-center justify-center text-green-700 bg-[#ffffff]">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-400/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Image className="text-green-400" size={32} />
                  </div>
                  <p className="font-medium">Upload a photo to get started</p>
                  <p className="text-sm mt-1">Your edited image will appear here</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
