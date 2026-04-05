import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AlertTriangle, BookOpen, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function DisclaimerModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const shown = localStorage.getItem("gst-disclaimer-shown");
    if (!shown) {
      setOpen(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("gst-disclaimer-shown", "true");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="max-w-lg"
        data-ocid="disclaimer.modal"
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-gov-navy">
            <AlertTriangle className="text-gov-gold" size={22} />
            Important Disclaimer
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="bg-yellow-50 border border-yellow-300 rounded p-4">
            <p className="text-sm font-semibold text-yellow-800 mb-2">
              This is a learning/practice portal only.
            </p>
            <ul className="text-sm text-yellow-700 space-y-1 list-disc pl-4">
              <li>
                This portal is <strong>NOT</strong> the official GST portal of
                the Government of India.
              </li>
              <li>
                It is <strong>not affiliated</strong> with GSTN, CBIC, or any
                government body.
              </li>
              <li>
                All data shown is <strong>mock/simulated</strong> for
                educational purposes.
              </li>
              <li>
                Do <strong>NOT</strong> use real personal or business
                information here.
              </li>
              <li>
                Intended for{" "}
                <strong>GST students and Chartered Accountants</strong> for
                practice only.
              </li>
            </ul>
          </div>
          <div className="flex items-start gap-3 bg-blue-50 border border-blue-200 rounded p-3">
            <BookOpen
              size={18}
              className="text-blue-600 mt-0.5 flex-shrink-0"
            />
            <p className="text-xs text-blue-700">
              This portal replicates the UI and workflows of gst.gov.in for
              educational purposes. The official GST portal is at{" "}
              <strong>https://www.gst.gov.in</strong>.
            </p>
          </div>
          <Button
            onClick={handleAccept}
            className="w-full bg-gov-navy hover:bg-gov-blue text-white"
            data-ocid="disclaimer.confirm_button"
          >
            I Understand — Continue to Learning Portal
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
