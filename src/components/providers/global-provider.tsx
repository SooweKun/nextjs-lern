"use client"
import { HeroUIProvider } from "@heroui/react";
import { type ReactNode } from "react";
import { TanstackProvider } from '@/components/providers/tanstack-provider';

export function GlobalProvider({ children }: { children: Readonly<ReactNode> }) {
    return (
        <TanstackProvider>
            <HeroUIProvider>
                <div className="dark">
                    {children}
                </div>
            </HeroUIProvider>
        </TanstackProvider>
    );
 }