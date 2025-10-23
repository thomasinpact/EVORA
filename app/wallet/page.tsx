"use client";

import { MobileShell } from "@/components/layout/MobileShell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownLeft, TrendingUp } from "lucide-react";

const transactions = [
  {
    id: 1,
    type: "credit",
    description: "Air Négociair",
    amount: 15,
    date: "Hier",
  },
  {
    id: 2,
    type: "debit",
    description: "Air Corporation",
    amount: 400,
    date: "Hier",
  },
  {
    id: 3,
    type: "credit",
    description: "SNCF",
    amount: 8,
    date: "12/05",
  },
  {
    id: 4,
    type: "debit",
    description: "Revue Sobo",
    amount: 2000,
    date: "11/05",
  },
];

export default function WalletPage() {
  return (
    <MobileShell>
      <div className="p-4 space-y-6">
        <div>
          <h1 className="text-2xl font-bold mb-2">Porte monnaie</h1>
        </div>

        <Card className="bg-primary text-white border-0">
          <CardContent className="p-6">
            <div className="mb-4">
              <p className="text-sm opacity-90">Solde total</p>
              <p className="text-4xl font-bold mt-1">1560€</p>
            </div>

            <Button
              className="w-full bg-white text-primary hover:bg-white/90 h-12 rounded-xl"
            >
              Effectuer un retrait
            </Button>
          </CardContent>
        </Card>

        <div>
          <h2 className="font-semibold mb-3">Transactions</h2>

          <div className="space-y-2">
            {transactions.map((transaction) => (
              <Card key={transaction.id}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-full ${
                        transaction.type === "credit"
                          ? "bg-green-100"
                          : "bg-red-100"
                      }`}
                    >
                      {transaction.type === "credit" ? (
                        <ArrowDownLeft className="w-4 h-4 text-green-600" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4 text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-sm">
                        {transaction.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {transaction.date}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`font-semibold ${
                      transaction.type === "credit"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {transaction.type === "credit" ? "+" : "-"}
                    {transaction.amount}€
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Button
            variant="outline"
            className="w-full mt-4 h-12 rounded-xl"
          >
            Transfert de l'argent
          </Button>
        </div>
      </div>
    </MobileShell>
  );
}
