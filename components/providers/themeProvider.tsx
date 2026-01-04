"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import * as React from "react";
import {
  ThemeProvider as NextThemesProvider,
  ThemeProviderProps,
} from "next-themes";
import Header from "../layout/header";
import { cn } from "@/lib/utils";
import MyClerkProvider from "./myClerk";

const queryClient = new QueryClient();

interface ExtendedThemeProviderProps extends ThemeProviderProps {
  containerClassName?: string;
}

export function ThemeProvider({
  children,
  containerClassName,
  ...props
}: ExtendedThemeProviderProps) {
  return (
    <NextThemesProvider 
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange={false}
      storageKey="theme"
      {...props}
    >
      <MyClerkProvider>
        <Header />
        <QueryClientProvider client={queryClient}>
          <main className={cn("container mx-auto px-4 py-6", containerClassName)}>
            {children}
          </main>
        </QueryClientProvider>
      </MyClerkProvider>
    </NextThemesProvider>
  );
}
