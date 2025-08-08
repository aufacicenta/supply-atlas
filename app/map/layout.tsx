import { MapContextController } from "@/context/map/MapContextController";

export default function MapLayout({ children }: { children: React.ReactNode }) {
  return (
    <MapContextController>
      <section>
        <div>{children}</div>
      </section>
    </MapContextController>
  );
}
