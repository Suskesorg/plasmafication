import { useState } from "react";
import { Download } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

interface ExportControlsProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  onExport: (format: string, quality: number) => void;
  disabled?: boolean;
}

export default function ExportControls({ canvasRef, onExport, disabled }: ExportControlsProps) {
  const [format, setFormat] = useState('png');
  const [quality, setQuality] = useState(90);

  const handleExport = () => {
    if (!canvasRef.current || disabled) return;
    onExport(format, quality);
  };

  return (
    <Card className="bg-white border-green-400/20">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-green-950 mb-4">Export</h3>
        
        <div className="space-y-3">
          <div>
            <Label className="text-sm font-medium text-green-950 mb-2">Format</Label>
            <Select value={format} onValueChange={setFormat}>
              <SelectTrigger className="w-full border-green-400/30 focus:ring-green-400">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="png">PNG (Transparent)</SelectItem>
                <SelectItem value="jpeg">JPG (No Transparency)</SelectItem>
                <SelectItem value="webp">WebP (Modern)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label className="text-sm font-medium text-green-950 mb-2">Quality</Label>
            <Slider
              value={[quality]}
              onValueChange={([value]) => setQuality(value)}
              min={50}
              max={100}
              step={1}
              className="w-full"
            />
            <div className="text-xs text-green-700 mt-1">{quality}%</div>
          </div>

          <Button
            onClick={handleExport}
            disabled={disabled}
            className="w-full bg-green-400 text-white hover:bg-green-700 transition-colors duration-200 font-medium pl-[-10px] pr-[-10px]"
          >
            <Download size={16} className="mr-2" />
            Get Plasmafied
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
