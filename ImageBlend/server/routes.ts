import type { Express } from "express";
import { createServer, type Server } from "http";
import path from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve static overlay assets if needed
  app.get('/api/overlays', (req, res) => {
    // Return overlay metadata for client-side generation
    const overlays = [
      { id: 'frame-classic', type: 'frame', name: 'Classic Frame' },
      { id: 'frame-dashed', type: 'frame', name: 'Dashed Frame' },
      { id: 'frame-circle', type: 'frame', name: 'Circle Frame' },
      { id: 'text-bold', type: 'text', name: 'Bold Text' },
      { id: 'shape-circle', type: 'shape', name: 'Circle' },
      { id: 'decoration-star', type: 'decoration', name: 'Star' }
    ];
    res.json(overlays);
  });

  const httpServer = createServer(app);
  return httpServer;
}
