
"use client";
import type { Metadata } from 'next';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Gamepad2, Home, Shield, Mail, Info, FileText, PanelLeft } from "lucide-react";
import Link from 'next/link';
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Sheet, SheetTrigger, SheetContent, SheetTitle } from "@/components/ui/sheet";

export const metadata: Metadata = {
  title: "Contact Us | PNG ONLINE CASINO",
};

const NavLink = ({ href, icon, children }: { href: string, icon: React.ReactNode, children: React.ReactNode }) => (
    <Link href={href} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
        {icon}
        {children}
    </Link>
);

const formSchema = z.object({
  name: z.string().min(1, { message: "Name is required." }),
  email: z.string().email({ message: "Invalid email address." }),
  message: z.string().min(1, { message: "Message is required." }),
});

export default function ContactPage() {
    const { toast } = useToast();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            message: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
        toast({
            title: "Message Sent!",
            description: "Thank you for contacting us. We will get back to you shortly.",
        });
        form.reset();
    }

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
                        <CardTitle>Contact Us</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Your Name" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email *</FormLabel>
                                            <FormControl>
                                                <Input type="email" placeholder="your.email@example.com" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="message"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Message *</FormLabel>
                                            <FormControl>
                                                <Textarea placeholder="Your message..." {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="submit">Submit</Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </main>

            <footer className="w-full p-4 mt-8 text-center text-muted-foreground text-sm border-t">
                <p>&copy; {new Date().getFullYear()} PNG ONLINE CASINO. All rights reserved.</p>
            </footer>
        </div>
    );
}
