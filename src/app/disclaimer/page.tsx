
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
  title: "Disclaimer | PNG ONLINE CASINO",
};

const NavLink = ({ href, icon, children }: { href: string, icon: React.ReactNode, children: React.ReactNode }) => (
    <Link href={href} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
        {icon}
        {children}
    </Link>
);

export default function DisclaimerPage() {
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
                        <CardTitle>Disclaimer</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <p>If you require any more information or have any questions about our site's disclaimer, please feel free to contact us by email at btoperation.benz@gmail.com.</p>

                        <div className="space-y-2">
                            <h3 className="text-2xl font-bold font-headline">Disclaimers for PNG ONLINE CASINO</h3>
                            <p>All the information on this website – https://wintru.bet/RF_BENZ – is published in good faith and for general information purpose only. PNG ONLINE CASINO does not make any warranties about the completeness, reliability and accuracy of this information. Any action you take upon the information you find on this website (PNG ONLINE CASINO), is strictly at your own risk. PNG ONLINE CASINO will not be liable for any losses and/or damages in connection with the use of our website.</p>
                            <p>From our website, you can visit other websites by following hyperlinks to such external sites. While we strive to provide only quality links to useful and ethical websites, we have no control over the content and nature of these sites. These links to other websites do not imply a recommendation for all the content found on these sites. Site owners and content may change without notice and may occur before we have the opportunity to remove a link which may have gone ‘bad’.</p>
                            <p>Please be also aware that when you leave our website, other sites may have different privacy policies and terms which are beyond our control. Please be sure to check the Privacy Policies of these sites as well as their “Terms of Service” before engaging in any business or uploading any information.</p>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-2xl font-bold font-headline">Consent</h3>
                            <p>By using our website, you hereby consent to our disclaimer and agree to its terms.</p>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-2xl font-bold font-headline">Update</h3>
                            <p>Should we update, amend or make any changes to this document, those changes will be prominently posted here.</p>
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
