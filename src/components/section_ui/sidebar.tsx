"use client"

import React, { useCallback, useMemo } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Search, Package, TrendingUp, PillIcon as Pills, X,
  LayoutDashboard, ArrowDownToLine, ArrowUpFromLine, FileText, Calendar,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Image from "next/image"

// Define prop types
interface SidebarContentProps {
  onMobileToggle: () => void;
  pathname: string;
}

interface SidebarProps {
  isMobileOpen: boolean;
  onMobileToggle: () => void;
}

// Highly optimized menu items with pre-rendered icons - defined outside component
const MENU_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Package, label: "Medicines", path: "/medicines" },
  { icon: ArrowDownToLine, label: "Stock In (RDD)", path: "/stock-in" },
  { icon: ArrowUpFromLine, label: "Dispense", path: "/dispense" },
  { icon: FileText, label: "Reports", path: "/reports" },
  { icon: Calendar, label: "Month Close", path: "/month-close" },
  { icon: TrendingUp, label: "Analytics", path: "/analytics" },
]

// Optimized menu item component with individual memoization
const MenuItem = React.memo(({ 
  item, 
  isActive 
}: { 
  item: typeof MENU_ITEMS[0]; 
  isActive: boolean 
}) => (
  <Link
    href={item.path}
    prefetch={true}
    className={cn(
      "flex items-center px-4 py-3 text-sm font-medium rounded-lg mb-1 transition-colors",
      isActive ? "text-blue-600 bg-blue-50" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
    )}
  >
    <item.icon className={cn("mr-3 h-5 w-5", isActive ? "text-blue-500" : "text-gray-500")} />
    {item.label}
  </Link>
))

MenuItem.displayName = "MenuItem"

// Search component memoized to prevent re-renders
const SearchBox = React.memo(() => (
  <div className="relative">
    <Input type="text" placeholder="Search medicines..." className="pl-10" />
    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
  </div>
))

SearchBox.displayName = "SearchBox"

// User profile component memoized
const UserProfile = React.memo(() => (
  <div className="flex items-center">
    <Image className="w-10 h-10 rounded-full"
      src="/placeholder.svg?height=40&width=40"
      alt="User profile"
      width={40}
      height={40}
    />
    <div className="ml-3">
      <p className="text-sm font-medium text-gray-900">Dr. Sarah Johnson</p>
      <p className="text-xs text-gray-500">Admin</p>
    </div>
  </div>
))

UserProfile.displayName = "UserProfile"

// Component extracted and fully optimized
const SidebarContent = React.memo(({ onMobileToggle, pathname }: SidebarContentProps) => {
  // Use useCallback for the toggle handler to maintain reference stability
  const handleMobileToggle = useCallback(() => {
    onMobileToggle();
  }, [onMobileToggle]);

  // Pre-calculate active states once
  const activeStates = useMemo(() => 
    MENU_ITEMS.map(item => ({ 
      ...item, 
      isActive: pathname === item.path 
    })), 
    [pathname]
  );
  
  return (
    <div className="flex flex-col w-64 h-full bg-white border-r border-gray-200">
      <div className="flex items-center justify-between h-16 px-4 border-b">
        <div className="flex items-center">
          <Pills className="text-blue-500 text-2xl mr-2" />
          <span className="text-xl font-semibold text-gray-800">MediTrack</span>
        </div>
        <Button 
          variant="ghost" 
          size="sm" 
          className="lg:hidden" 
          onClick={handleMobileToggle}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="px-4 py-6">
        <SearchBox />
      </div>

      <nav className="flex-1 overflow-y-auto px-2">
        {activeStates.map((item) => (
          <MenuItem key={item.label} item={item} isActive={item.isActive} />
        ))}
      </nav>

      <div className="px-4 py-4 border-t">
        <UserProfile />
      </div>
    </div>
  );
});

SidebarContent.displayName = "SidebarContent";

export function Sidebar({ isMobileOpen, onMobileToggle }: SidebarProps) {
  const pathname = usePathname();
  
  // Use useCallback for the toggle handler to maintain reference stability
  const handleMobileToggle = useCallback(() => {
    onMobileToggle();
  }, [onMobileToggle]);
  
  // Memoize the SidebarContent instances to avoid re-rendering
  const desktopSidebar = useMemo(() => (
    <SidebarContent onMobileToggle={handleMobileToggle} pathname={pathname} />
  ), [handleMobileToggle, pathname]);
  
  const mobileSidebar = useMemo(() => (
    isMobileOpen && (
      <div className="lg:hidden fixed inset-0 z-40 bg-gray-900 bg-opacity-50">
        <SidebarContent onMobileToggle={handleMobileToggle} pathname={pathname} />
      </div>
    )
  ), [isMobileOpen, handleMobileToggle, pathname]);

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        {desktopSidebar}
      </div>

      {/* Mobile Sidebar */}
      {mobileSidebar}
    </>
  );
}
