import { useState, useMemo } from "react";
import type { Service } from "./types/service";
import { services } from "./data/services";
import { ServiceList } from "./components/ServiceList";
import { Summary } from "./components/Summary";

export default function App() {
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);

  const handleAddService = (service: Service) => {
    setSelectedServices((prev) => [...prev, service]);
  };

  const totalPrice = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.price, 0),
    [selectedServices]
  );

  return (
    <div className="container">
      <h1>Дополнительные услуги</h1>
      <ServiceList services={services} onAdd={handleAddService} />
      <Summary services={selectedServices} total={totalPrice} />
    </div>
  );
}
