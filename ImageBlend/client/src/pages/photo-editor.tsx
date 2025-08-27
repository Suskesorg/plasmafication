import { useState, useCallback } from "react";
import { Layers } from "lucide-react";
import PhotoUpload from "@/components/photo-upload";
import CanvasWorkspace from "@/components/canvas-workspace";
import OverlayGallery from "@/components/overlay-gallery";
import CanvasControls from "@/components/canvas-controls";
import ExportControls from "@/components/export-controls";
import Footer from "@/components/footer";
import { useCanvas } from "@/hooks/use-canvas";
import plasmaLogo from "@assets/Plasma-logo-white_1754975674687.png";
import headerBackground from "@assets/2_1754982627096.png";
import mainBackground from "@assets/2_1754983180457.png";

export interface OverlayType {
  id: string;
  type: 'frame' | 'text' | 'shape' | 'decoration' | 'image';
  name: string;
  data: any;
}

export interface OverlayProperties {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  flipHorizontal: boolean;
  flipVertical: boolean;
}

export default function PhotoEditor() {
  const [uploadedImage, setUploadedImage] = useState<HTMLImageElement | null>(null);
  const [selectedOverlay, setSelectedOverlay] = useState<OverlayType | null>(null);
  const [overlayProperties, setOverlayProperties] = useState<OverlayProperties>({
    x: 50,
    y: 50,
    scale: 100,
    rotation: 0,
    flipHorizontal: false,
    flipVertical: false
  });

  const {
    canvasRef,
    redrawCanvas,
    exportCanvas,
    resetCanvas,
    clearOverlay
  } = useCanvas({
    uploadedImage,
    selectedOverlay,
    overlayProperties
  });

  const handleImageUpload = useCallback((image: HTMLImageElement) => {
    setUploadedImage(image);
  }, []);

  const handleOverlaySelect = useCallback((overlay: OverlayType) => {
    // Preload image if it's an image overlay
    if (overlay.type === 'image' && overlay.data.src) {
      const img = new Image();
      img.onload = () => {
        const overlayWithImage = {
          ...overlay,
          data: {
            ...overlay.data,
            imageElement: img
          }
        };
        setSelectedOverlay(overlayWithImage);
      };
      img.src = overlay.data.src;
    } else {
      setSelectedOverlay(overlay);
    }
    setOverlayProperties({
      x: 50,
      y: 50,
      scale: 100,
      rotation: 0,
      flipHorizontal: false,
      flipVertical: false
    });
  }, []);

  const handlePropertyChange = useCallback((property: keyof OverlayProperties, value: number | boolean) => {
    setOverlayProperties(prev => ({
      ...prev,
      [property]: value
    }));
  }, []);

  const handleReset = useCallback(() => {
    resetCanvas();
    setOverlayProperties({
      x: 50,
      y: 50,
      scale: 100,
      rotation: 0,
      flipHorizontal: false,
      flipVertical: false
    });
  }, [resetCanvas]);

  const handleClear = useCallback(() => {
    clearOverlay();
    setSelectedOverlay(null);
  }, [clearOverlay]);

  return (
    <div className="min-h-screen flex flex-col bg-repeat bg-[#0f211d]" style={{ color: '#0A1512' }}>
      {/* Header */}
      <header className="shadow-sm bg-cover bg-center bg-no-repeat relative" style={{ backgroundImage: `url(${headerBackground})` }}>
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <h1 className="font-bold text-[#dcefeb] text-[45px]">Plasma Studio</h1>
            </div>
            <div className="flex items-center space-x-4">
              <img 
                src={plasmaLogo} 
                alt="Plasma Logo" 
                className="h-8 w-auto"
              />
            </div>
          </div>
        </div>
      </header>
      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-6 h-full min-h-[600px]">
          
          {/* Left Panel - Upload & Controls */}
          <div className="lg:col-span-1 space-y-6">
            <PhotoUpload onImageUpload={handleImageUpload} />
            
            <CanvasControls
              overlayProperties={overlayProperties}
              onPropertyChange={handlePropertyChange}
              onReset={handleReset}
              onClear={handleClear}
              hasOverlay={!!selectedOverlay}
            />

            <ExportControls 
              canvasRef={canvasRef}
              onExport={exportCanvas}
              disabled={!uploadedImage}
            />
          </div>

          {/* Center Panel - Canvas */}
          <div className="lg:col-span-4">
            <CanvasWorkspace 
              canvasRef={canvasRef}
              uploadedImage={uploadedImage}
              selectedOverlay={selectedOverlay}
              overlayProperties={overlayProperties}
              onPropertyChange={handlePropertyChange}
            />
          </div>

          {/* Right Panel - Overlay Gallery */}
          <div className="lg:col-span-1">
            <OverlayGallery 
              onOverlaySelect={handleOverlaySelect}
              selectedOverlay={selectedOverlay}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
