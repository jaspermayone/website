// components/HardwareSection.tsx
// The hardware list on /uses. It was the /hardware page before.
import { hardware } from "@/lib/defs";
import { HardwareItem } from "@/lib/types";
import { muted, rule, sectionTitle } from "@/lib/styles";

const categoryLabels: Record<HardwareItem["category"], string> = {
  computer: "Computers",
  mobile: "Mobile Devices",
  wearable: "Wearables",
  accessory: "Accessories",
  "smart-home": "Smart Home",
  networking: "Networking",
  "3d-printer": "3D Printing",
};

const categoryOrder: HardwareItem["category"][] = [
  "computer",
  "mobile",
  "wearable",
  "accessory",
  "smart-home",
  "networking",
  "3d-printer",
];

export default function HardwareSection() {
  return (
    <section
      id="hardware"
      className={`mt-8 flex scroll-mt-8 flex-col gap-6 border-t pt-5 ${rule}`}
    >
      <div className="flex flex-wrap items-baseline gap-x-10 gap-y-1">
        <h2 className="text-2xl leading-tight tracking-[-0.02em]">
          My Hardware
        </h2>
        <p className={muted}>
          All my Apple devices are named after Harry Potter characters.
        </p>
      </div>

      {categoryOrder.map((category) => {
        const items = hardware.filter((item) => item.category === category);
        if (items.length === 0) return null;

        return (
          <section
            key={category}
            className="grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-[12rem_minmax(0,1fr)]"
          >
            <h3 className={sectionTitle}>
              {categoryLabels[category]}{" "}
              <span className={`text-sm ${muted}`}>({items.length})</span>
            </h3>
            <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <li
                  key={item.device}
                  className={`flex flex-col gap-0.5 border-b py-2.5 ${rule}`}
                >
                  <span>{item.device}</span>
                  {item.name && (
                    <span className="text-sm text-[#177a4e] dark:text-[#6fd3a4]">
                      &ldquo;{item.name}&rdquo;
                    </span>
                  )}
                  {item.details && (
                    <span className={`text-sm ${muted}`}>{item.details}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </section>
  );
}
