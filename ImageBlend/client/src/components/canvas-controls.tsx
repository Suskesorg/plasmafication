import { Undo, X, FlipHorizontal, FlipVertical } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import type { OverlayProperties } from "@/pages/photo-editor";

interface CanvasControlsProps {
  overlayProperties: OverlayProperties;
  onPropertyChange: (property: keyof OverlayProperties, value: number | boolean) => void;
  onReset: () => void;
  onClear: () => void;
  hasOverlay: boolean;
}

export default function CanvasControls({
  overlayProperties,
  onPropertyChange,
  onReset,
  onClear,
  hasOverlay
}: CanvasControlsProps) {
  return (
    <Card className="bg-white border-green-400/20">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-green-950 mb-4">Canvas Tools</h3>
        
        <div className="space-y-4">
          {/* Position Controls */}
          <div>
            <Label className="text-sm font-medium text-green-950 mb-2">Position</Label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs text-green-700 mb-1">X</Label>
                <Slider
                  value={[overlayProperties.x]}
                  onValueChange={([value]) => onPropertyChange('x', value)}
                  max={100}
                  step={1}
                  className="w-full"
                  disabled={!hasOverlay}
                />
              </div>
              <div>
                <Label className="text-xs text-green-700 mb-1">Y</Label>
                <Slider
                  value={[overlayProperties.y]}
                  onValueChange={([value]) => onPropertyChange('y', value)}
                  max={100}
                  step={1}
                  className="w-full"
                  disabled={!hasOverlay}
                />
              </div>
            </div>
          </div>

          {/* Size Control */}
          <div>
            <Label className="text-sm font-medium text-green-950 mb-2">Size</Label>
            <Slider
              value={[overlayProperties.scale]}
              onValueChange={([value]) => onPropertyChange('scale', value)}
              min={10}
              max={1000}
              step={1}
              className="w-full"
              disabled={!hasOverlay}
            />
            <div className="text-xs text-green-700 mt-1">{overlayProperties.scale}%</div>
          </div>

          {/* Rotation Control */}
          <div>
            <Label className="text-sm font-medium text-green-950 mb-2">Rotation</Label>
            <Slider
              value={[overlayProperties.rotation]}
              onValueChange={([value]) => onPropertyChange('rotation', value)}
              min={0}
              max={360}
              step={1}
              className="w-full"
              disabled={!hasOverlay}
            />
            <div className="text-xs text-green-700 mt-1">{overlayProperties.rotation}°</div>
          </div>

          {/* Flip Controls */}
          <div>
            <Label className="text-sm font-medium text-green-950 mb-2">Flip</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPropertyChange('flipHorizontal', !overlayProperties.flipHorizontal)}
                disabled={!hasOverlay}
                className={`${overlayProperties.flipHorizontal ? 'bg-green-400 text-white' : 'bg-green-400/10 text-green-700'} border-green-400/30 hover:bg-green-400/20`}
              >
                <FlipHorizontal size={14} className="mr-1" />
                H-Flip
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPropertyChange('flipVertical', !overlayProperties.flipVertical)}
                disabled={!hasOverlay}
                className={`${overlayProperties.flipVertical ? 'bg-green-400 text-white' : 'bg-green-400/10 text-green-700'} border-green-400/30 hover:bg-green-400/20`}
              >
                <FlipVertical size={14} className="mr-1" />
                V-Flip
              </Button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="pt-2 border-t border-green-400/20">
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onReset}
                className="bg-green-400/10 text-green-700 border-green-400/30 hover:bg-green-400/20"
              >
                <Undo size={14} className="mr-1" />
                Reset
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onClear}
                disabled={!hasOverlay}
                className="bg-green-400/10 text-green-700 border-green-400/30 hover:bg-green-400/20"
              >
                <X size={14} className="mr-1" />
                Clear
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
