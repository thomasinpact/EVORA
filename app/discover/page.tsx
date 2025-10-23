"use client";

import { MobileShell } from "@/components/layout/MobileShell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Calendar } from "lucide-react";
import Image from "next/image";

const events = [
  {
    id: 1,
    title: "Tournoi de basketball",
    date: "8 Juin 2025",
    location: "Nancy",
    price: "Gratuit",
    image: "https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg",
    category: "Sport",
    status: "Ouvert",
  },
  {
    id: 2,
    title: "Atelier de peinture",
    date: "15 Juin 2025",
    location: "Paris",
    price: "25€",
    image: "https://images.pexels.com/photos/1269968/pexels-photo-1269968.jpeg",
    category: "Art",
    status: "Ouvert",
  },
  {
    id: 3,
    title: "Séminaire d'entreprise",
    date: "3 Juil 2025",
    location: "Strasbourg",
    price: "0€",
    image: "https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg",
    category: "Business",
    status: "Ouvert",
  },
];

export default function DiscoverPage() {
  return (
    <MobileShell>
      <div className="p-4 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
            E
          </div>
          <h1 className="text-xl font-bold">Mes événements</h1>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Rechercher un événement..."
            className="pl-10 h-12 rounded-xl"
          />
        </div>

        <div className="space-y-3">
          {events.map((event) => (
            <Card key={event.id} className="overflow-hidden">
              <div className="flex gap-3 p-3">
                <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-sm truncate">
                      {event.title}
                    </h3>
                    <Badge
                      variant={event.price === "Gratuit" ? "secondary" : "default"}
                      className={
                        event.price === "Gratuit"
                          ? "bg-green-100 text-green-700 hover:bg-green-100"
                          : "bg-red-100 text-red-700 hover:bg-red-100"
                      }
                    >
                      {event.price}
                    </Badge>
                  </div>

                  <div className="space-y-1 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{event.date}</span>
                      <span>•</span>
                      <MapPin className="w-3 h-3" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <Badge
                    variant="secondary"
                    className="mt-2 bg-green-100 text-green-700 text-xs"
                  >
                    {event.status}
                  </Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </MobileShell>
  );
}
