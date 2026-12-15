import { T } from "@/lib/i18n";
import { musicText } from "@/data/media";

export default function MusicPanel() {
  return (
    <p className="text-sm leading-relaxed text-foreground/85">
      <T v={musicText} />
    </p>
  );
}
