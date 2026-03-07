import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface HashDisplayProps {
  hash: string;
  showBadge?: boolean;
}

export default function HashDisplay({ hash, showBadge = false }: HashDisplayProps) {
  const [copied, setCopied] = useState(false);
  const truncated = hash.length > 16 ? `${hash.slice(0, 8)}...${hash.slice(-4)}` : hash;

  const handleCopy = () => {
    navigator.clipboard.writeText(hash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1.5 bg-muted rounded-full px-3 py-1">
        <span className="font-mono text-xs text-muted-foreground">{truncated}</span>
        <div className="cursor-pointer hover:text-primary transition-colors" onClick={handleCopy}>
          {copied ? <Check size={12} className="text-success" /> : <Copy size={12} />}
        </div>
      </div>
      {showBadge && (
        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">✓ On-Chain</span>
      )}
    </div>
  );
}
