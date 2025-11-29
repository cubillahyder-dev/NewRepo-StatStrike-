
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard,
  Dumbbell,
  Trophy,
  Users,
  BrainCircuit,
  LogOut,
  ChevronDown,
  FilePlus,
  Video,
  BotMessageSquare,
  BarChart,
  GitBranch,
} from 'lucide-react';
import { FistIcon } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import React from 'react';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  {
    label: 'Workouts',
    icon: Dumbbell,
    subItems: [
      { href: '/workouts/log', label: 'Log Workout', icon: FilePlus },
      { href: '/workouts/tracker', label: 'Motion Tracker', icon: Video },
    ],
  },
  { href: '/challenges', label: 'Challenges', icon: Trophy },
  { href: '/community', label: 'Community', icon: Users },
  {
    label: 'AI Tools',
    icon: BrainCircuit,
    subItems: [
      { href: '/ai/workout-generator', label: 'Workout Generator', icon: GitBranch },
      { href: '/ai/progress-insights', label: 'Progress Insights', icon: BarChart },
      { href: '/ai/shadow-boxing-coach', label: 'Boxing Coach', icon: BotMessageSquare },
    ],
  },
];

export function SidebarNav() {
  const pathname = usePathname();
  const avatar = PlaceHolderImages.find(img => img.id === 'avatar1');

  return (
    <>
      <SidebarHeader className="flex items-center gap-2">
        <FistIcon className="size-8 text-primary" />
        <h1 className="text-xl font-bold text-primary-foreground group-data-[collapsible=icon]:hidden">
          Stat Strike
        </h1>
        <div className="flex-1" />
        <SidebarTrigger className="hidden md:flex" />
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) =>
            item.subItems ? (
              <Collapsible key={item.label} className="w-full">
                <SidebarMenuItem className="relative">
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton
                      className="group/button w-full justify-start"
                      tooltip={item.label}
                      variant="ghost"
                    >
                      <item.icon />
                      <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                      <ChevronDown className="ml-auto size-4 shrink-0 transition-transform duration-200 group-data-[state=open]/button:rotate-180 group-data-[collapsible=icon]:hidden" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                </SidebarMenuItem>
                <CollapsibleContent asChild>
                  <SidebarMenuSub>
                    {item.subItems.map((subItem) => (
                      <SidebarMenuSubItem key={subItem.href}>
                        <Link href={subItem.href}>
                          <SidebarMenuSubButton isActive={pathname === subItem.href}>
                            <subItem.icon />
                            <span>{subItem.label}</span>
                          </SidebarMenuSubButton>
                        </Link>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
            ) : (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                  <SidebarMenuButton isActive={pathname === item.href} tooltip={item.label} variant="ghost">
                    <item.icon />
                    <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            )
          )}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="border-t">
        <div className="flex items-center gap-3 p-2">
          <Avatar className="size-9">
            {avatar && <AvatarImage src={avatar.imageUrl} alt="User Avatar" />}
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-semibold text-primary-foreground">
              John Doe
            </span>
            <span className="text-xs text-muted-foreground">john.doe@example.com</span>
          </div>
          <Button variant="ghost" size="icon" className="ml-auto group-data-[collapsible=icon]:hidden">
            <LogOut />
          </Button>
        </div>
      </SidebarFooter>
    </>
  );
}
