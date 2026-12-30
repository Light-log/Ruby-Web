import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { INSTAGRAM } from "@/lib/plantilla";

/** La descarga directa cerró en octubre de 2026: la plantilla se entrega por mensaje. */
export function DescargaPlantilla() {
  return (
    <div className="rounded-2xl border border-crimson/20 bg-white/80 p-5 shadow-card">
      <p className="text-sm font-semibold text-ivory">Te la enviamos por mensaje, gratis y sin registro.</p>
      <p className="mt-1 text-sm text-ivory-dim">Escríbenos <strong>STOCK</strong> por mensaje directo en Instagram.</p>
      <a href={INSTAGRAM} target="_blank" rel="noreferrer" data-track="contact" className="mt-4 block">
        <Button as="span" size="lg" className="w-full"><MessageCircle className="h-4 w-4" /> Pedirla por Instagram</Button>
      </a>
    </div>
  );
}
