import type { Service } from "../types/service";
import { ServiceItem } from "./ServiceItem";

interface Props {
  services: Service[];
  onAdd: (service: Service) => void;
}

export function ServiceList({ services, onAdd }: Props) {
  return (
    <div className="services">
      {services.map((service) => (
        <ServiceItem key={service.id} service={service} onAdd={onAdd} />
      ))}
    </div>
  );
}