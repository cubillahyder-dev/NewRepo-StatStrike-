'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  LayoutDashboard,
  Dumbbell,
  Trophy,
  Users,
  BrainCircuit,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const mobileMenuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/workouts/tracker', label: 'Workouts', icon: Dumbbell },
  { href: '/challenges', label: 'Challenges', icon: Trophy },
  { href: '/community', label: 'Community', icon: Users },
  { href: '/ai/workout-generator', label: 'AI', icon: BrainCircuit },
];

export function MobileNav() {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const auth = useAuth();
  const { toast } = useToast();
  const { user } = useUser();
  const avatar = PlaceHolderImages.find(img => img.id === 'avatar1');

  if (!isMobile) {
    return null;
  }

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: 'Logged Out',
        description: 'You have been successfully logged out.',
      });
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
    <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-sidebar border-t border-sidebar-border z-50">
      <div className="flex items-center justify-around h-20">
        {mobileMenuItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant={isActive ? 'default' : 'ghost'}
                    size="icon"
                    className={`flex flex-col gap-1 h-16 w-16 rounded-none ${
                      isActive
                        ? 'text-sidebar-primary bg-sidebar-accent'
                        : 'text-sidebar-foreground hover:bg-sidebar-accent'
                    }`}
                  >
                    <item.icon className="size-5" />
                    <span className="text-xs font-medium">{item.label}</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top" className="mb-2">
                  {item.label}
                </TooltipContent>
              </Tooltip>
            </Link>
          );
        })}

        {/* User Profile Menu */}
        <Dialog>
          <DialogTrigger asChild>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="flex flex-col gap-1 h-16 w-16 rounded-none text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <Avatar className="size-5">
                    {avatar && (
                      <AvatarImage src={user?.photoURL || avatar.imageUrl} alt="User Avatar" />
                    )}
                    <AvatarFallback className="text-xs">
                      {user?.email?.charAt(0).toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-xs font-medium">Profile</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent side="top" className="mb-2">
                Profile
              </TooltipContent>
            </Tooltip>
          </DialogTrigger>
          <DialogContent className="w-80">
            <DialogHeader>
              <DialogTitle>Profile</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <Avatar className="size-12">
                  {avatar && (
                    <AvatarImage src={user?.photoURL || avatar.imageUrl} alt="User Avatar" />
                  )}
                  <AvatarFallback>{user?.email?.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground">
                    {user?.displayName || 'User'}
                  </span>
                  <span className="text-xs text-muted-foreground">{user?.email}</span>
                </div>
              </div>
              <Button variant="destructive" onClick={handleLogout} className="w-full gap-2">
                <LogOut className="size-4" />
                Log Out
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </nav>
  );
}
