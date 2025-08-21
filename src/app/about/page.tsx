
"use client";
import type { Metadata } from 'next';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Gamepad2, Home, Shield, Mail, Info, FileText, PanelLeft } from "lucide-react";
import Link from 'next/link';
import React from "react";
import { Sheet, SheetTrigger, SheetContent, SheetTitle } from "@/components/ui/sheet";

export const metadata: Metadata = {
  title: "About Us | PNG ONLINE CASINO",
};

const NavLink = ({ href, icon, children }: { href: string, icon: React.ReactNode, children: React.ReactNode }) => (
    <Link href={href} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
        {icon}
        {children}
    </Link>
);

export default function AboutUsPage() {
    return (
        <div className="bg-background text-foreground min-h-screen flex flex-col antialiased font-body">
            <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
                <div className="container mx-auto flex items-center justify-between p-4">
                    <div className="flex items-center gap-2 text-2xl font-bold text-primary">
                        <Gamepad2 className="w-8 h-8" />
                        <h1 className="font-headline">PNG ONLINE CASINO</h1>
                    </div>
                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                        <NavLink href="/" icon={<Home className="w-4 h-4" />} >Home</NavLink>
                        <NavLink href="/privacy-policy" icon={<Shield className="w-4 h-4" />}>Privacy Policy</NavLink>
                        <NavLink href="/contact" icon={<Mail className="w-4 h-4" />}>Contact Us</NavLink>
                        <NavLink href="/about" icon={<Info className="w-4 h-4" />}>About Us</NavLink>
                        <NavLink href="/disclaimer" icon={<FileText className="w-4 h-4" />}>Disclaimer</NavLink>
                    </nav>
                     <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="icon" className="md:hidden">
                                <PanelLeft className="w-5 h-5" />
                                <span className="sr-only">Toggle Menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left">
                            <SheetTitle className="sr-only">Menu</SheetTitle>
                            <div className="flex flex-col gap-4 p-4">
                                <div className="flex items-center gap-2 text-2xl font-bold text-primary">
                                    <Gamepad2 className="w-8 h-8" />
                                    <h1 className="font-headline">PNG ONLINE CASINO</h1>
                                </div>
                                <Separator />
                                <nav className="flex flex-col gap-4">
                                    <NavLink href="/" icon={<Home className="w-4 h-4" />} >Home</NavLink>
                                    <NavLink href="/privacy-policy" icon={<Shield className="w-4 h-4" />}>Privacy Policy</NavLink>
                                    <NavLink href="/contact" icon={<Mail className="w-4 h-4" />}>Contact Us</NavLink>
                                    <NavLink href="/about" icon={<Info className="w-4 h-4" />}>About Us</NavLink>
                                    <NavLink href="/disclaimer" icon={<FileText className="w-4 h-4" />}>Disclaimer</NavLink>
                                </nav>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
                <Separator />
            </header>

            <main className="container mx-auto p-4 md:p-8 flex-grow">
                <Card>
                    <CardHeader>
                        <CardTitle>About Us</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                             <p>PNG ONLINE CASINO is an entertainment-based website with a dedicated team built with the motive to provide the latest version of PNG ONLINE CASINO APK to users. We also provide information related to PNG ONLINE CASINO on this website which you can find in the blog section. So now, you don't have to worry because all the information you need is just a click away.</p>
                        </div>
                        
                        <div className="space-y-2">
                            <h3 className="text-2xl font-bold font-headline">Our Mission</h3>
                            <p>This website is for entertainment purposes only, we do not own this application and we are not the official developers of this game. Our main motive is to provide the best user interface to our users to ensure a great user experience by taking into account their safety and security.</p>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-2xl font-bold font-headline">Contact Us</h3>
                            <p>Thank you for choosing PNG ONLINE CASINO. If you have any questions or suggestions, do not hesitate to contact us.</p>
                        </div>
                    </CardContent>
                </Card>
            </main>

            <footer className="w-full p-4 mt-8 text-center text-muted-foreground text-sm border-t">
                <p>&copy; {new Date().getFullYear()} PNG ONLINE CASINO. All rights reserved.</p>
            </footer>
        </div>
    );
}
