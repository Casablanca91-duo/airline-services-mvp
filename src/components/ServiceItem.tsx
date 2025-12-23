import type { Service } from "../types/service";

interface Props {
  service: Service;
  onAdd: (service: Service) => void;
}

export function ServiceItem({ service, onAdd }: Props) {
  return (
    <div className="service-card">
      <div>
        <h3>{service.title}</h3>
        <p>{service.price} ₽</p>
      </div>
      <button onClick={() => onAdd(service)}>Добавить</button>
    </div>
  );
}