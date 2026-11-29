// components/HardwareSection.tsx
// The hardware list on /uses. It was the /hardware page before.
import { hardware } from "@/lib/defs";
import { HardwareItem } from "@/lib/types";
import {
  Home,
  Laptop,
  Pencil,
  Printer,
  Smartphone,
  Watch,
  Wifi,
} from "lucide-react";

const categoryLabels: Record<HardwareItem["category"], string> = {
  computer: "Computers",
  mobile: "Mobile Devices",
  wearable: "Wearables",
  accessory: "Accessories",
  "smart-home": "Smart Home",
  networking: "Networking",
  "3d-printer": "3D Printing",
};

const categoryIcons: Record<
  HardwareItem["category"],
  React.ComponentType<{ size?: number; className?: string }>
> = {
  computer: Laptop,
  mobile: Smartphone,
  wearable: Watch,
  accessory: Pencil,
  "smart-home": Home,
  networking: Wifi,
  "3d-printer": Printer,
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
    <section id="hardware" className="mt-10 scroll-mt-8">
      <h1
        className="mb-2 text-xl font-semibold text-zinc-800 dark:text-white"
        style={{ fontFamily: "var(--font-balgin)" }}
      >
        My Hardware
      </h1>
      <p className="mb-6 text-zinc-600 italic dark:text-white/70">
        All my Apple devices are named after Harry Potter characters.
      </p>

      <div className="space-y-8">
        {categoryOrder.map((category) => {
          const items = hardware.filter((item) => item.category === category);
          if (items.length === 0) return null;
          const Icon = categoryIcons[category];

          return (
            <section key={category}>
              <h2
                className="mb-3 flex items-center gap-2 text-lg font-semibold text-zinc-700 dark:text-zinc-200"
                style={{ fontFamily: "var(--font-balgin)" }}
              >
                <Icon
                  size={20}
                  className="text-green-600 dark:text-green-400"
                />
                <span>{categoryLabels[category]}</span>
                <span className="ml-1 text-sm font-normal text-zinc-400 dark:text-zinc-500">
                  ({items.length})
                </span>
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <div
                    key={item.device}
                    className="rounded-lg border border-zinc-200 bg-white/50 p-4 transition-[border-color,box-shadow] hover:border-zinc-300 hover:shadow-sm dark:border-zinc-700 dark:bg-zinc-800/20 dark:hover:border-zinc-600"
                  >
                    <div className="font-medium text-zinc-800 dark:text-zinc-100">
                      {item.device}
                    </div>
                    {item.name && (
                      <div className="mt-1 text-sm text-green-600 dark:text-green-400">
                        &ldquo;{item.name}&rdquo;
                      </div>
                    )}
                    {item.details && (
                      <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                        {item.details}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
