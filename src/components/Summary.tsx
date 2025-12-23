import type { Service } from "../types/service";

interface Props {
  services: Service[];
  total: number;
}

export function Summary({ services, total }: Props) {
  if (services.length === 0) return null;

  return (
    <div className="summary">
      <h2>Итого</h2>
      <ul>
        {services.map((s, index) => (
          <li key={index}>
            {s.title} — {s.price} ₽
          </li>
        ))}
      </ul>
      <strong>Сумма: {total} ₽</strong>
      <button className="checkout">Оформить заказ</button>
    </div>
  );
}