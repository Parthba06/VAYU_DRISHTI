import { Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "#1e3a8a" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Globe size={20} className="text-primary-bright" />
              <span className="font-display font-extrabold text-primary-foreground">VayuDrishti</span>
            </div>
            <p className="text-sm text-primary-border leading-relaxed">Carbon accountability for a sustainable future</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-primary-foreground mb-3">Quick Links</h4>
            <div className="space-y-2">
              {["Platform", "About", "How It Works", "Contact"].map((l) => (
                <div key={l} className="text-sm text-primary-border hover:text-primary-foreground cursor-pointer transition-colors">{l}</div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-primary-foreground mb-3">SDG Alignment</h4>
            <p className="text-sm text-primary-border">Supported by SDG 13 · SDG 9 · SDG 12 · SDG 16</p>
          </div>
        </div>
      </div>
      <div className="border-t" style={{ borderColor: "#1e40af" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-xs text-primary-border text-center">© 2026 VayuDrishti · Endor Environmental Alliance · Built for real climate accountability</p>
        </div>
      </div>
    </footer>
  );
}
