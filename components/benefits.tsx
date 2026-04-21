import { Clock, Shield, Banknote, Users, Award, Headphones } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "Виїзд за 30 хвилин",
    description: "Швидкий виїзд майстра в будь-яку точку міста",
  },
  {
    icon: Shield,
    title: "Гарантія 2 роки",
    description: "Офіційна гарантія на всі виконані роботи",
  },
  {
    icon: Banknote,
    title: "Чесні ціни",
    description: "Фіксована вартість без прихованих платежів",
  },
  {
    icon: Users,
    title: "Досвідчені майстри",
    description: "Команда професіоналів з досвідом 15+ років",
  },
  {
    icon: Award,
    title: "Якісні матеріали",
    description: "Використовуємо тільки сертифіковані матеріали",
  },
  {
    icon: Headphones,
    title: "Підтримка 24/7",
    description: "Консультація та виклик майстра цілодобово",
  },
];

export function Benefits() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Чому обирають нас
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Понад 10 000 задоволених клієнтів довіряють нам свою сантехніку
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="flex gap-4 p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <div className="w-12 h-12 shrink-0 rounded-lg bg-primary/20 flex items-center justify-center">
                <benefit.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
