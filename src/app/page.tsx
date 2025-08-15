
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowDownToLine, LogIn, MessageCircle, Send, UserPlus, Globe, Crown } from "lucide-react";
import React from "react";

const NeonIcon = ({ children }: { children: React.ReactNode }) => (
  <div className="text-lime-400 drop-shadow-[0_0_6px_theme(colors.lime.400)]">
    {children}
  </div>
);

export default function CasinoPage() {
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col items-center justify-center p-4 antialiased font-body sm:p-6 md:p-8">
      <header className="w-full max-w-2xl text-center mb-8">
        <div className="flex items-center justify-center gap-3 text-4xl sm:text-5xl font-bold">
          <NeonIcon><Crown className="w-10 h-10" /></NeonIcon>
          <h1 className="font-headline animate-text-glow">PNG ONLINE CASINO</h1>
        </div>
        <p className="mt-2 text-lg text-accent">Your Ultimate Gaming Destination</p>
      </header>

      <main className="w-full max-w-md">
        <Card className="bg-card/70 border-primary/20 shadow-lg shadow-primary/10 backdrop-blur-sm">
          <CardContent className="p-6 space-y-4">
            <Button size="lg" className="w-full text-lg py-7 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg shadow-lg animate-pulse-glow">
              <UserPlus className="w-6 h-6 mr-3" /> REGISTER ID
            </Button>
            <Button size="lg" className="w-full text-lg py-7 bg-green-500 hover:bg-green-600 text-white rounded-lg shadow-lg">
              <MessageCircle className="w-6 h-6 mr-3" /> WHATSAPP
            </Button>
            <Button size="lg" className="w-full text-lg py-7 bg-sky-500 hover:bg-sky-600 text-white rounded-lg shadow-lg">
              <Send className="w-6 h-6 mr-3" /> TELEGRAM
            </Button>
            <Button size="lg" className="w-full text-lg py-7 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-lg shadow-lg">
              <Globe className="w-6 h-6 mr-3" /> WEBSITE
            </Button>

            <Separator className="my-4 bg-primary/20" />

            <div className="text-center">
                <p className="text-accent tracking-wider font-semibold">DOWNLOAD LINK</p>
                <div className="flex flex-col sm:flex-row gap-4 mt-3">
                    <Button size="lg" className="flex-1 text-md py-6 bg-gray-700 hover:bg-gray-800 text-white rounded-lg">
                        <ArrowDownToLine className="w-5 h-5 mr-2" /> iOS
                    </Button>
                    <Button size="lg" className="flex-1 text-md py-6 bg-gray-700 hover:bg-gray-800 text-white rounded-lg">
                        <ArrowDownToLine className="w-5 h-5 mr-2" /> ANDROID
                    </Button>
                </div>
            </div>

            <Separator className="my-4 bg-primary/20" />

            <Button size="lg" className="w-full text-lg py-7 bg-accent hover:bg-accent/90 text-background rounded-lg shadow-lg animate-pulse-glow" style={{ animationDelay: '0.5s' }}>
              <LogIn className="w-6 h-6 mr-3" /> LOGIN
            </Button>

          </CardContent>
        </Card>
      </main>

      <footer className="w-full p-4 mt-8 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} PNG ONLINE CASINO. All rights reserved.</p>
      </footer>
    </div>
  );
}
