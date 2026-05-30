import {
  Droplets,
  Wrench,
  Thermometer,
  ShowerHeadIcon,
  Pipette,
  WashingMachine,
  Bath,
  Waves,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Pipette,
    title: "Усунення протікань",
    description:
      "Швидке усунення протікань труб, кранів, змішувачів. Аварійний виїзд 24/7.",
  },
  {
    icon: Wrench,
    title: "Ремонт труб",
    description:
      "Заміна та ремонт водопровідних і каналізаційних труб будь-якої складності.",
  },
  {
    icon: Waves,
    title: "Прочистка каналізації",
    description:
      "Професійна прочистка засорів механічним та гідродинамічним методом.",
  },
  {
    icon: ShowerHeadIcon,
    title: "Встановлення сантехніки",
    description:
      "Монтаж змішувачів, душових кабін, ванн, унітазів, раковин, біде.",
  },
  {
    icon: Thermometer,
    title: "Встановлення бойлерів",
    description:
      "Монтаж та підключення водонагрівачів, котлів, систем опалення.",
  },
  {
    icon: WashingMachine,
    title: "Підключення техніки",
    description:
      "Встановлення пральних та посудомийних машин, фільтрів для води.",
  },
  {
    icon: Bath,
    title: "Ремонт ванної кімнати",
    description:
      "Комплексний ремонт ванної: від проектування до здачі під ключ.",
  },
  {
    icon: Droplets,
    title: "Заміна стояків",
    description:
      "Заміна стояків водопостачання та каналізації в багатоквартирних будинках.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Всі види сантехнічних послуг
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Виконуємо роботи будь-якої складності — від усунення дрібних
            протікань до капітального ремонту сантехніки
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group hover:border-primary/50 transition-colors"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
