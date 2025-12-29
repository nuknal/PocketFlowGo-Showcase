"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Github, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";
import { useState } from "react";

import { ModeToggle } from "@/components/mode-toggle";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center px-4">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="hidden font-bold sm:inline-block text-xl">
              PocketFlowGo
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link href="#features" className="transition-colors hover:text-foreground/80 text-foreground/60">Features</Link>
            <Link href="#advantages" className="transition-colors hover:text-foreground/80 text-foreground/60">Advantages</Link>
            <Link href="#contact" className="transition-colors hover:text-foreground/80 text-foreground/60">Contact</Link>
          </nav>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0">
             <SheetHeader>
                <SheetTitle className="text-left">PocketFlowGo</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-4 mt-4">
              <Link
                href="#features"
                className="block px-2 py-1 text-lg"
                onClick={() => setOpen(false)}
              >
                Features
              </Link>
              <Link
                href="#advantages"
                className="block px-2 py-1 text-lg"
                onClick={() => setOpen(false)}
              >
                Advantages
              </Link>
              <Link
                href="#contact"
                className="block px-2 py-1 text-lg"
                onClick={() => setOpen(false)}
              >
                Contact
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
             <Link href="/" className="mr-6 flex items-center space-x-2 md:hidden">
                <span className="font-bold inline-block">
                PocketFlowGo
                </span>
            </Link>
          </div>
          <nav className="flex items-center space-x-2">
            <Link href="https://github.com/nuknal/PocketFlowGo" target="_blank" rel="noreferrer">
              <Button variant="ghost" size="icon">
                <Github className="h-4 w-4" />
                <span className="sr-only">GitHub</span>
              </Button>
            </Link>
            <ModeToggle />
            <Link href="#get-started">
                <Button size="sm">Get Started</Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
