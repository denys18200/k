"use client";

import { Phone, Clock, Shield, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
      <div className="container relative mx-auto px-4 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2 text-sm text-primary">
              <Clock className="h-4 w-4" />
              <span>Працюємо цілодобово</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Професійні сантехнічні послуги{" "}
              <span className="text-primary">24/7</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              Аварійний виїзд майстра за 30 хвилин. Всі види сантехнічних робіт
              з гарантією якості. Чесні ціни без прихованих платежів.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="text-lg gap-2"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <Phone className="h-5 w-5" />
                Викликати майстра
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg"
                onClick={() =>
                  document
                    .getElementById("services")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Наші послуги
              </Button>
            </div>
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-5 w-5 text-primary" />
                <span>Гарантія 2 роки</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Wrench className="h-5 w-5 text-primary" />
                <span>Досвід 15+ років</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-5 w-5 text-primary" />
                <span>Виїзд за 30 хв</span>
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="relative bg-card rounded-2xl p-8 border border-border">
              <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold">
                Терміново!
              </div>
              <h3 className="text-2xl font-bold mb-6">Потрібна допомога?</h3>
              <a
                href="tel:+380998167502"
                className="flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl p-6 transition-colors"
              >
                <Phone className="h-8 w-8" />
                <div>
                  <div className="text-sm opacity-80">Телефонуйте зараз</div>
                  <div className="text-2xl font-bold">+380 99 816 75 02</div>
                </div>
              </a>
              <p className="text-center text-muted-foreground mt-4 text-sm">
                Безкоштовна консультація
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
