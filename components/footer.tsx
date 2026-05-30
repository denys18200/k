import { Droplets, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Droplets className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">СантехПро</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Професійні сантехнічні послуги у Львові та області. Працюємо
              цілодобово без вихідних.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Послуги</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Усунення протікань</li>
              <li>Ремонт труб</li>
              <li>Прочистка каналізації</li>
              <li>Встановлення сантехніки</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Контакти</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="tel:+380998167502"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  +380 99 816 75 02
                </a>
              </li>
              <li>
                <a
                  href="mailto:SantexProLviv@gmail.com"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  SantexProLviv@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/SantexPro_Lviv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  @SantexPro_Lviv
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Графік роботи</h4>
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4 mt-0.5" />
              <div>
                <p>Цілодобово</p>
                <p>Без вихідних та свят</p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} СантехПро. Всі права захищені.</p>
        </div>
      </div>
    </footer>
  );
}
