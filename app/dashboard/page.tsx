"use client";

import { MobileShell } from "@/components/layout/MobileShell";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Users, TrendingUp, Euro } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <MobileShell>
      <div className="p-4 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Vue d'ensemble de vos événements
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Users className="w-4 h-4 text-primary" />
                </div>
              </div>
              <p className="text-2xl font-bold">2,400</p>
              <p className="text-xs text-muted-foreground">Participants</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Euro className="w-4 h-4 text-green-600" />
                </div>
              </div>
              <p className="text-2xl font-bold">1,560€</p>
              <p className="text-xs text-muted-foreground">Revenus</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                </div>
              </div>
              <p className="text-2xl font-bold">75</p>
              <p className="text-xs text-muted-foreground">Affluence</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Users className="w-4 h-4 text-purple-600" />
                </div>
              </div>
              <p className="text-2xl font-bold">4.2</p>
              <p className="text-xs text-muted-foreground">Note moyenne</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Événements récents</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Tournoi de basketball</p>
                <p className="text-xs text-muted-foreground">8 Juin 2025</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-green-600">+120€</p>
                <p className="text-xs text-muted-foreground">45 participants</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">Atelier de peinture</p>
                <p className="text-xs text-muted-foreground">15 Juin 2025</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-green-600">+400€</p>
                <p className="text-xs text-muted-foreground">16 participants</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Button asChild className="w-full h-12 rounded-xl" size="lg">
          <Link href="/events/create">
            <Plus className="w-5 h-5 mr-2" />
            Créer un événement
          </Link>
        </Button>
      </div>
    </MobileShell>
  );
}
