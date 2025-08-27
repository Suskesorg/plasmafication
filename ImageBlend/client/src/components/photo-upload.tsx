import { useCallback, useRef } from "react";
import { CloudUpload } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface PhotoUploadProps {
  onImageUpload: (image: HTMLImageElement) => void;
}

export default function PhotoUpload({ onImageUpload }: PhotoUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const processFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file type",
        description: "Please upload a valid image file (JPG, PNG, WebP).",
        variant: "destructive"
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        onImageUpload(img);
        toast({
          title: "Image uploaded",
          description: "Your photo has been uploaded successfully."
        });
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  }, [onImageUpload, toast]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  }, [processFile]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      processFile(file);
    }
  }, [processFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  return (
    <Card className="bg-white border-green-400/20">
      <CardContent className="p-6">
        <h2 className="text-lg font-semibold text-green-950 mb-4">Upload Photo</h2>
        
        <div
          className="border-2 border-dashed border-green-400 rounded-lg p-6 text-center hover:border-green-700 hover:bg-green-50/50 transition-all duration-200 cursor-pointer"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={handleClick}
        >
          <div className="space-y-3">
            <div className="w-12 h-12 bg-green-400/10 rounded-full flex items-center justify-center mx-auto">
              <CloudUpload className="text-green-400" size={24} />
            </div>
            <div>
              <p className="text-green-950 font-medium">Drop your photo here</p>
              <p className="text-green-700 text-sm">or click to browse</p>
            </div>
            <p className="text-xs text-green-700">Supports JPG and PNG</p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleFileSelect}
          />
        </div>
      </CardContent>
    </Card>
  );
}
