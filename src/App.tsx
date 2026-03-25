import { Toaster } from "sonner";

import { PlateEditor } from "@/components/editor/plate-editor";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function App() {
  return (
    <TooltipProvider>
      <div className="flex flex-col">
        <div className="h-[80px] border-1">13</div>
        <div className="flex flex-1 ">
          <div className="w-[200px] border-1">123</div>
          <PlateEditor />
          <Toaster />
        </div>
      </div>
    </TooltipProvider>
  );
}
