"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Apple, Smartphone, Star, ThumbsDown, ThumbsUp, Spade } from "lucide-react";
import React from "react";

const NeonIcon = ({ children }: { children: React.ReactNode }) => (
  <div className="text-lime-400 drop-shadow-[0_0_6px_theme(colors.lime.400)]">
    {children}
  </div>
);

export default function CasinoPage() {
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col items-center justify-center p-4 antialiased font-body sm:p-6 md:p-8">
      <header className="absolute top-0 left-0 w-full p-6 flex justify-center md:justify-start z-10">
        <div className="flex items-center gap-2 text-2xl font-bold">
          <NeonIcon><Spade className="w-6 h-6" /></NeonIcon>
          <span className="font-headline animate-text-glow">PNG ONLINE CASINO</span>
        </div>
      </header>

      <main className="container mx-auto flex flex-col items-center justify-center text-center space-y-10 md:space-y-12">
        <section className="mt-20 md:mt-10 text-center">
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold font-headline animate-text-glow">
            PNG ONLINE CASINO
          </h1>
          <p className="mt-4 text-lg md:text-xl text-accent">Your Ultimate Online Casino Experience</p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
          <Card className="bg-card/70 border-primary/20 shadow-lg shadow-primary/10 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-accent tracking-wider">User Ratings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-center gap-2">
                <div className="flex text-lime-400 drop-shadow-[0_0_6px_theme(colors.lime.400)]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} fill="currentColor" className="w-6 h-6" />
                  ))}
                </div>
                <span className="font-bold text-lg text-foreground/90">5.0</span>
              </div>
              <Separator className="bg-primary/20" />
              <div className="flex justify-around text-foreground/80">
                <div className="flex items-center gap-2">
                  <NeonIcon><ThumbsUp className="w-5 h-5" /></NeonIcon>
                  <span>1.2M Likes</span>
                </div>
                <div className="flex items-center gap-2">
                  <NeonIcon><ThumbsDown className="w-5 h-5" /></NeonIcon>
                  <span>1.1k Dislikes</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/70 border-primary/20 shadow-lg shadow-primary/10 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-accent tracking-wider">Platform Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-lg text-foreground/90">
              <p>Version: <span className="font-semibold text-foreground">2.1.0</span></p>
              <p>Last Updated: <span className="font-semibold text-foreground">July 26, 2024</span></p>
              <p>Status: <span className="font-semibold text-lime-400">Online</span></p>
            </CardContent>
          </Card>
        </section>

        <section className="w-full max-w-lg pt-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="flex-1 text-lg py-8 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg shadow-lg animate-pulse-glow">
              <Apple className="w-8 h-8 mr-4" /> Download for iOS
            </Button>
            <Button size="lg" className="flex-1 text-lg py-8 bg-accent hover:bg-accent/90 text-background rounded-lg shadow-lg animate-pulse-glow" style={{ animationDelay: '1s' }}>
              <Smartphone className="w-8 h-8 mr-4" /> Download for Android
            </Button>
          </div>
        </section>

      </main>

      <footer className="absolute bottom-0 w-full p-4 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} PNG ONLINE CASINO. All rights reserved.</p>
      </footer>
    </div>
  );
}
