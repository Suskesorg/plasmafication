import { Star, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { generateOverlay } from "@/lib/overlay-generator";
import type { OverlayType } from "@/pages/photo-editor";
import plasmaLogoWhite from "@assets/white-transparent_1754980431704.png";
import plasmaLogoBlack from "@assets/black-transparent_1754980931139.png";
import trillionsCap from "@assets/PNG_1754982068592.png";

interface OverlayGalleryProps {
  onOverlaySelect: (overlay: OverlayType) => void;
  selectedOverlay: OverlayType | null;
}

const predefinedOverlays: OverlayType[] = [
  { id: 'plasma-logo-white', type: 'image', name: 'Plasma Logo White', data: { src: plasmaLogoWhite, width: 100, height: 100 } },
  { id: 'plasma-logo-black', type: 'image', name: 'Plasma Logo Black', data: { src: plasmaLogoBlack, width: 100, height: 100 } },
  { id: 'trillions-cap', type: 'image', name: 'Trillions Cap', data: { src: trillionsCap, width: 100, height: 100 } }
];

export default function OverlayGallery({ onOverlaySelect, selectedOverlay }: OverlayGalleryProps) {

  const handleOverlayClick = (overlay: OverlayType) => {
    onOverlaySelect(overlay);
  };

  const renderOverlayPreview = (overlay: OverlayType) => {
    switch (overlay.type) {
      case 'image':
        return (
          <div className="w-full h-full flex items-center justify-center p-2">
            <img 
              src={overlay.data.src} 
              alt={overlay.name}
              className="max-w-full max-h-full object-contain"
            />
          </div>
        );
      case 'frame':
        if (overlay.data.style === 'classic') {
          return (
            <div className="w-full h-full bg-green-400/10 rounded border-4 border-green-400 flex items-center justify-center">
              <span className="text-xs text-green-700 font-medium">Classic Frame</span>
            </div>
          );
        } else if (overlay.data.style === 'dashed') {
          return (
            <div className="w-full h-full bg-green-400/10 rounded-lg border-2 border-dashed border-green-400 flex items-center justify-center">
              <span className="text-xs text-green-700 font-medium">Dashed Frame</span>
            </div>
          );
        }
        break;
      case 'text':
        return (
          <div className="w-full h-full flex items-center justify-center">
            <span className={`text-green-700 ${overlay.data.style === 'bold' ? 'text-lg font-bold' : 'text-sm italic'}`}>
              {overlay.data.style === 'bold' ? 'TEXT' : 'Script Text'}
            </span>
          </div>
        );
      case 'shape':
        if (overlay.data.shape === 'circle') {
          return (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-8 h-8 bg-green-400 rounded-full"></div>
            </div>
          );
        } else if (overlay.data.shape === 'square') {
          return (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-8 h-8 bg-green-400"></div>
            </div>
          );
        } else if (overlay.data.shape === 'triangle') {
          return (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-green-400"></div>
            </div>
          );
        } else if (overlay.data.shape === 'diamond') {
          return (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-6 h-8 bg-green-400 transform rotate-45"></div>
            </div>
          );
        }
        break;
      case 'decoration':
        return (
          <div className="w-full h-full flex items-center justify-center">
            {overlay.data.icon === 'star' ? (
              <Star className="text-green-400" size={24} fill="currentColor" />
            ) : (
              <Heart className="text-green-400" size={24} fill="currentColor" />
            )}
          </div>
        );
    }
    return null;
  };

  return (
    <Card className="bg-white border-green-400/20 h-full flex flex-col rounded-2xl overflow-hidden">
      <div className="p-4 bg-[#152f28] text-[#dcefeb]">
        <h2 className="text-lg font-semibold text-[#dcefeb]">Plasmafication</h2>
        <p className="text-sm mt-1 text-[#dcefeb]">Choose your overlay</p>
      </div>
      <CardContent className="flex-1 p-4 overflow-y-auto bg-[#dcefeb]">
        <div className="space-y-3">
          {/* Overlay Grid */}
          <div className="grid grid-cols-1 gap-4">
            {predefinedOverlays.map((overlay, index) => (
              <div key={overlay.id} className="text-center">
                <div
                  className="aspect-square rounded-lg border-2 cursor-pointer transition-all duration-200 p-2 group border-green-400 bg-[#152f28]"
                  onClick={() => handleOverlayClick(overlay)}
                >
                  {renderOverlayPreview(overlay)}
                </div>
                <div className="mt-2 text-sm text-[#0A1512] font-medium">
                  {index === 0 ? "White" : index === 1 ? "Black" : "Trillions Cap"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
