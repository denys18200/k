"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch("https://hook.eu1.make.com/6cz96who9iotrj0ckbr9bwfmomkeyext", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    setSubmitted(true);
    setFormData({ name: "", phone: "", message: "" });

    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">

        {/* TITLE */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Зв&apos;яжіться з нами
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Залиште заявку або зателефонуйте — ми працюємо цілодобово
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* FORM */}
          <Card>
            <CardHeader>
              <CardTitle>Залишити заявку</CardTitle>
            </CardHeader>

            <CardContent>
              {submitted ? (
                <div className="text-center py-8">
                  <Send className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h3 className="text-xl font-semibold mb-2">Дякуємо!</h3>
                  <p className="text-muted-foreground">
                    Ми зв&apos;яжемося з вами найближчим часом
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Ваше ім&apos;я</FieldLabel>
                      <Input
                        placeholder="Іван Петренко"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                      />
                    </Field>

                    <Field>
                      <FieldLabel>Телефон</FieldLabel>
                      <Input
                        type="tel"
                        placeholder="+38 (0XX) XXX-XX-XX"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        required
                      />
                    </Field>

                    <Field>
                      <FieldLabel>Повідомлення</FieldLabel>
                      <Textarea
                        rows={4}
                        placeholder="Опишіть проблему..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                      />
                    </Field>

                    <Button type="submit" className="w-full" size="lg">
                      Надіслати заявку
                    </Button>
                  </FieldGroup>
                </form>
              )}
            </CardContent>
          </Card>

          {/* CONTACT INFO */}
          <div className="space-y-6">

            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <Phone className="h-7 w-7 text-primary" />
                <div>
                  <div className="text-sm text-muted-foreground">Телефон</div>
                  <div className="text-xl font-bold">+380 99 816 75 02</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <Mail className="h-7 w-7 text-primary" />
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <div className="text-xl font-bold">
                    SantexProLviv@gmail.com
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <MessageCircle className="h-7 w-7 text-primary" />
                <div>
                  <div className="text-sm text-muted-foreground">Telegram</div>
                  <div className="text-xl font-bold">@SantexPro_Lviv</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <MapPin className="h-7 w-7 text-primary" />
                <div>
                  <div className="text-sm text-muted-foreground">
                    Зона обслуговування
                  </div>
                  <div className="text-xl font-bold">Львів та область</div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-card border border-border rounded-xl p-6">
              <p className="text-sm text-muted-foreground">
                Працюємо без вихідних. Виїзд майстра безкоштовний. Оплата після виконання роботи.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
