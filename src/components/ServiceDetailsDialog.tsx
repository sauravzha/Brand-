import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle2, Layers, ArrowRight } from "lucide-react";
import { ServiceDetail } from "@/data/serviceDetails";

interface ServiceDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  service: ServiceDetail | null;
}

const ServiceDetailsDialog = ({ open, onOpenChange, service }: ServiceDetailsDialogProps) => {
  if (!service) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-card border-border text-foreground">
        <DialogHeader className="space-y-2 pb-2 border-b border-border">
          <span className="studio-eyebrow">Capability Scope</span>
          <DialogTitle className="text-2xl sm:text-3xl font-extrabold font-display text-foreground">
            {service.title}
          </DialogTitle>
          <p className="text-sm font-medium text-primary">{service.tagline}</p>
          <DialogDescription className="text-sm text-muted-foreground leading-relaxed pt-1">
            {service.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 pt-2">
          {service.deliverables && service.deliverables.length > 0 && (
            <div className="p-5 rounded-xl border border-border bg-muted/40">
              <h3 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2 font-display">
                <Layers className="w-4 h-4 text-primary" />
                <span>Core Deliverables</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {service.deliverables.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs sm:text-sm text-foreground/90">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="text-sm font-bold mb-3 text-foreground font-display uppercase tracking-wider">
              How We Execute
            </h3>
            <div className="space-y-2">
              {service.whyChooseUs.map((reason) => (
                <div
                  key={reason}
                  className="flex items-start gap-2.5 p-3 rounded-xl border border-border bg-background/60"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">{reason}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold mb-3 text-foreground font-display uppercase tracking-wider">
              Measured Outcomes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-2.5 p-3 rounded-xl border border-border bg-muted/30"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-foreground/90">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground text-center sm:text-left">
              Want this scoped for your team? Request a tailored plan.
            </p>
            <button
              onClick={() => {
                onOpenChange(false);
                const contact = document.getElementById("contact");
                contact?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-studio-primary w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Discuss This Service</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ServiceDetailsDialog;
