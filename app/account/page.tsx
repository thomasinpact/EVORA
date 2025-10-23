"use client";

import { MobileShell } from "@/components/layout/MobileShell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Bell,
  CreditCard,
  Settings,
  LogOut,
  ChevronRight,
  User,
} from "lucide-react";
import Image from "next/image";

export default function AccountPage() {
  return (
    <MobileShell>
      <div className="p-4 space-y-6">
        <h1 className="text-2xl font-bold">Mon compte</h1>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white text-xl font-bold">
              JM
            </div>
            <div className="flex-1">
              <h2 className="font-semibold text-lg">Jean-Edouard Martin</h2>
              <p className="text-sm text-muted-foreground">
                jean.martin@example.com
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-2">
          <MenuButton
            icon={User}
            label="Modifier mes informations"
            href="/account/edit"
          />
          <MenuButton
            icon={Bell}
            label="Notifications"
            href="/account/notifications"
          />
          <MenuButton
            icon={CreditCard}
            label="Moyens de paiement"
            href="/account/payment"
          />
          <MenuButton
            icon={Settings}
            label="Préférences"
            href="/account/preferences"
          />
        </div>

        <Button
          variant="outline"
          className="w-full h-12 rounded-xl text-destructive hover:text-destructive"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Déconnexion
        </Button>
      </div>
    </MobileShell>
  );
}

interface MenuButtonProps {
  icon: any;
  label: string;
  href: string;
}

function MenuButton({ icon: Icon, label, href }: MenuButtonProps) {
  return (
    <Card className="hover:bg-accent transition-colors cursor-pointer">
      <CardContent className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-secondary rounded-lg">
            <Icon className="w-5 h-5" />
          </div>
          <span className="font-medium">{label}</span>
        </div>
        <ChevronRight className="w-5 h-5 text-muted-foreground" />
      </CardContent>
    </Card>
  );
}
