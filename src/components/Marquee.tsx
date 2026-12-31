import { models } from "@/lib/data";
import type { Locale } from "@/lib/types";

export default function Marquee({ locale }: { locale: Locale }) {
  const items = [...models, ...models];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((group) => (
          <div className="marquee-group" key={group}>
            {modelGroup(items, locale)}
          </div>
        ))}
      </div>
    </div>
  );
}

function modelGroup(items: typeof models, locale: Locale) {
  return items.map((model, index) => (
    <span className="marquee-item" key={`${model.id}-${index}`}>
      {model.name[locale]}
      <i />
    </span>
  ));
}
