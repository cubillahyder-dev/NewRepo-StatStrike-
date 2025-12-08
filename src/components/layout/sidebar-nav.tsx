

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  useSidebar,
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
  ClipboardList,
} from 'lucide-react';
import { FistIcon } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import React from 'react';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/firebase';


const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  {
    label: 'Workouts',
    icon: Dumbbell,
    subItems: [
      { href: '/workouts/log', label: 'Log Workout', icon: FilePlus },
      { href: '/workouts/templates', label: 'Workout Templates', icon: ClipboardList },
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
  const { state } = useSidebar();
  const auth = useAuth();
  const { toast } = useToast();
  const { user } = useUser();


  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: 'Logged Out',
        description: 'You have been successfully logged out.',
      });
      // Redirect handled by AuthStateChangeProvider
    } catch (error) {
      console.error('Logout Error:', error);
      toast({
        variant: 'destructive',
        title: 'Logout Failed',
        description: 'An error occurred while logging out.',
      });
    }
  };


  return (
    <>
      <SidebarHeader className="flex items-center gap-2">
        <FistIcon className="size-8 text-primary" />
        <h1 className="text-xl font-bold text-primary group-data-[collapsible=icon]:hidden">
          Stat Strike
        </h1>
        <div className="flex-1" />
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) =>
            item.subItems ? (
              <Collapsible key={item.label} className="w-full">
                <SidebarMenuItem className="relative">
                  <Tooltip>
                    <TooltipTrigger asChild>
                       <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                          className="group/button w-full justify-start"
                          variant="default"
                        >
                          <item.icon />
                          <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                          <ChevronDown className="ml-auto size-4 shrink-0 transition-transform duration-200 group-data-[state=open]/button:rotate-180 group-data-[collapsible=icon]:hidden" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                    </TooltipTrigger>
                    {state === 'collapsed' && (
                        <TooltipContent side="right">{item.label}</TooltipContent>
                    )}
                  </Tooltip>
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
                   <Tooltip>
                    <TooltipTrigger asChild>
                      <SidebarMenuButton isActive={pathname === item.href} variant="default">
                        <item.icon />
                        <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                      </SidebarMenuButton>
                    </TooltipTrigger>
                     {state === 'collapsed' && (
                        <TooltipContent side="right">{item.label}</TooltipContent>
                    )}
                  </Tooltip>
                </Link>
              </SidebarMenuItem>
            )
          )}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="border-t">
        <div className="flex items-center gap-3 p-2">
            <Tooltip>
                <TooltipTrigger asChild>
                    <Avatar className="size-9">
                        {avatar && <AvatarImage src={user?.photoURL || avatar.imageUrl} alt="User Avatar" />}
                        <AvatarFallback>{user?.email?.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
                    </Avatar>
                </TooltipTrigger>
                 <TooltipContent side="right">{user?.displayName || user?.email}</TooltipContent>
            </Tooltip>
          
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-semibold text-foreground">
              {user?.displayName || 'User'}
            </span>
            <span className="text-xs text-muted-foreground">{user?.email}</span>
          </div>
          <Tooltip>
            <TooltipTrigger asChild>
                 <Button variant="ghost" size="icon" className="ml-auto" onClick={handleLogout}>
                    <LogOut />
                </Button>
            </TooltipTrigger>
             <TooltipContent side="right">Log Out</TooltipContent>
          </Tooltip>
        </div>
      </SidebarFooter>
    </>
  );
}
