"use client";
import { AppSidebar } from "@/components/app-sidebar";
import AppBar from "@/components/AppBar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import React from "react";

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const title =
    pathname.split("/").at(-1) === "tasks"
      ? `${pathname.split("/").at(-2)} Tasks`
      : pathname.split("/").at(-1);
  return (
    <SidebarProvider className="flex  ">
      <AppSidebar />
      <SidebarInset className="p-10    border">
        <AppBar>
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-4xl capitalize font-semibold text-gray-700">
              {title}
            </h1>
          </div>
        </AppBar>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
