"use client";

import * as React from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import AtomIcon from "@/components/icons/atom";
import BracketsIcon from "@/components/icons/brackets";
import ProcessorIcon from "@/components/icons/proccesor";
import CuteRobotIcon from "@/components/icons/cute-robot";
import EmailIcon from "@/components/icons/email";
import GearIcon from "@/components/icons/gear";
import MonkeyIcon from "@/components/icons/monkey";
import DotsVerticalIcon from "@/components/icons/dots-vertical";
import { Bullet } from "@/components/ui/bullet";
import LockIcon from "@/components/icons/lock";
import Image from "next/image";
import { useIsV0 } from "@/lib/v0-context";

// This is sample data for the sidebar
const data = {
  navMain: [
    {
      title: "Tools",
      items: [
        {
          title: "Overview",
          url: "/",
          icon: BracketsIcon,
          isActive: true,
        },
        {
          title: "Laboratory",
          url: "/laboratory",
          icon: AtomIcon,
          isActive: false,
        },
        {
          title: "Devices",
          url: "/devices",
          icon: ProcessorIcon,
          isActive: false,
        },
        {
          title: "Security",
          url: "/security",
          icon: CuteRobotIcon,
          isActive: false,
        },
        {
          title: "Communication",
          url: "/communication",
          icon: EmailIcon,
          isActive: false,
        },
        {
          title: "Admin Settings",
          url: "/admin",
          icon: GearIcon,
          isActive: false,
          locked: true,
        },
      ],
    },
  ],
  desktop: {
    title: "Desktop (Online)",
    status: "online",
  },
  user: {
    name: "KRIMSON",
    email: "krimson@joyco.studio",
    avatar: "/avatars/user_krimson.png",
  },
};

export function DashboardSidebar({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Sidebar>, 'children'>) {
  const isV0 = useIsV0();

  return (
    <Sidebar
      {...props}
      className={cn(
        "group/sidebar sticky top-6 flex h-[calc(100vh-3rem)] min-h-[28rem] flex-col overflow-hidden rounded-3xl border border-sidebar-border/60 bg-sidebar/95 p-0 text-sidebar-foreground shadow-[0_30px_60px_-28px_rgba(24,24,27,0.55)] backdrop-blur-xl supports-[backdrop-filter]:bg-sidebar/80",
        className
      )}
    >
      <SidebarHeader className="group flex items-center gap-3 border-b border-sidebar-border/50 bg-sidebar/85 px-5 py-4 backdrop-blur">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-sidebar-border/50 bg-sidebar-primary/15 text-sidebar-primary-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-sidebar-primary">
          <MonkeyIcon className="size-9 transition-transform duration-300 group-hover:scale-[1.2]" />
        </div>
        <div className="grid flex-1 text-left text-sm leading-tight">
          <span className="text-2xl font-display tracking-[0.18em] text-sidebar-primary">M.O.N.K.Y.</span>
          <span className="text-xs uppercase text-sidebar-foreground/65">
            The OS for Rebels
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent className="flex-1 overflow-y-auto px-4 py-6">
        {data.navMain.map((group, i) => (
          <SidebarGroup
            className={cn(
              "space-y-3 rounded-2xl border border-sidebar-border/40 bg-sidebar/60 px-3 py-4 backdrop-blur-sm",
              i === 0 ? "mt-0" : "mt-5"
            )}
            key={group.title}
          >
            <SidebarGroupLabel className="flex items-center text-xs font-semibold uppercase tracking-[0.35em] text-sidebar-foreground/60">
              <Bullet className="mr-2 h-2 w-2 text-sidebar-primary" />
              {group.title}
            </SidebarGroupLabel>
            <SidebarGroupContent className="space-y-2">
              <SidebarMenu className="space-y-1">
                {group.items.map((item) => (
                  <SidebarMenuItem
                    key={item.title}
                    className={cn(
                      "relative",
                      item.locked && "pointer-events-none opacity-60",
                      isV0 && "pointer-events-none"
                    )}
                    data-disabled={item.locked}
                  >
                    <SidebarMenuButton
                      asChild={!item.locked}
                      isActive={item.isActive}
                      disabled={item.locked}
                      className={cn(
                        "group/menu disabled:cursor-not-allowed",
                        item.locked && "opacity-60"
                      )}
                    >
                      {item.locked ? (
                        <div className="flex w-full items-center gap-3">
                          <item.icon className="size-5 text-sidebar-foreground/60" />
                          <span className="flex-1 truncate">{item.title}</span>
                        </div>
                      ) : (
                        <a href={item.url} className="flex w-full items-center gap-3 no-underline">
                          <item.icon
                            className={cn(
                              "size-5 text-sidebar-foreground/60 transition-colors duration-200 group-hover/menu:text-sidebar-accent-foreground",
                              item.isActive && "text-sidebar-primary-foreground"
                            )}
                          />
                          <span className="flex-1 truncate">{item.title}</span>
                        </a>
                      )}
                    </SidebarMenuButton>
                    {item.locked && (
                      <SidebarMenuBadge className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full border border-sidebar-border/50 bg-sidebar-accent/80 text-sidebar-primary">
                        <LockIcon className="size-4" />
                      </SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border/50 bg-sidebar/85 px-4 py-5 backdrop-blur">
        <SidebarGroup className="space-y-3">
          <SidebarGroupLabel className="flex items-center text-xs font-semibold uppercase tracking-[0.35em] text-sidebar-foreground/60">
            <Bullet className="mr-2 h-2 w-2 text-sidebar-primary" />
            User
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <Popover>
                  <PopoverTrigger className="group flex w-full items-center gap-3 rounded-2xl border border-sidebar-border/40 bg-sidebar/70 p-1.5 transition-all duration-200 hover:-translate-y-[1px] hover:border-sidebar-border/60 hover:bg-sidebar-accent/80">
                    <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-sidebar-border/60 bg-sidebar-primary text-sidebar-primary-foreground">
                      <Image
                        src={data.user.avatar}
                        alt={data.user.name}
                        width={120}
                        height={120}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="group/item flex flex-1 items-center gap-3 rounded-xl bg-sidebar-accent/70 px-3 py-2 transition-colors duration-200 group-hover:bg-sidebar-accent/80 group-data-[state=open]:bg-sidebar-accent-active group-data-[state=open]:text-sidebar-accent-foreground">
                      <div className="grid flex-1 text-left text-sm leading-tight">
                        <span className="truncate text-xl font-display text-sidebar-primary">
                          {data.user.name}
                        </span>
                        <span className="truncate text-xs uppercase text-sidebar-foreground/60 transition-opacity group-hover/item:opacity-100">
                          {data.user.email}
                        </span>
                      </div>
                      <DotsVerticalIcon className="ml-auto size-4 text-sidebar-foreground/50 transition-opacity group-hover/item:opacity-100" />
                    </div>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-56 rounded-2xl border border-sidebar-border/60 bg-sidebar/95 p-1.5 text-sidebar-foreground shadow-[0_24px_60px_-30px_rgba(24,24,27,0.65)] backdrop-blur"
                    placement="bottomRight"
                  >
                    <div className="flex flex-col gap-1">
                      <button className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors hover:bg-sidebar-accent/80">
                        <MonkeyIcon className="h-4 w-4 text-sidebar-primary" />
                        Account
                      </button>
                      <button className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors hover:bg-sidebar-accent/80">
                        <GearIcon className="h-4 w-4 text-sidebar-primary" />
                        Settings
                      </button>
                    </div>
                  </PopoverContent>
                </Popover>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarFooter>

      <SidebarRail className="hidden" />
    </Sidebar>
  );
}
