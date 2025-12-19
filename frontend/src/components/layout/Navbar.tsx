"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ChevronDown, User, LogOut } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Navbar() {
    const router = useRouter();
    const [user, setUser] = useState<{ name: string; email: string; role: string; avatar?: string } | null>(null);

    useEffect(() => {
        // Check for user in localStorage
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse user data", e);
            }
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        window.location.href = "/login";
    };

    const navItems = [
        {
            label: "Jobs",
            href: "/jobs",
            children: [
                { label: "All Jobs", href: "/jobs" },
                { label: "Freshers", href: "/jobs/freshers" },
                { label: "Internships", href: "/jobs/internships" },
                { label: "Govt / DRDO", href: "/jobs/govt" },
            ]
        },
        {
            label: "Learning",
            href: "/learning",
            children: [
                { label: "Articles", href: "/learning/articles" },
                { label: "DSA & Prep", href: "/learning/dsa" },
                { label: "Roadmaps", href: "/learning/roadmaps" },
                { label: "Video Courses", href: "/learning/courses", badge: "Soon" },
                { label: "Job Ready Assessment", href: "/learning/assessments", badge: "Soon" },
            ]
        },
        {
            label: "Tools",
            href: "/tools",
            children: [
                { label: "Job Tracker", href: "/tools/tracker" },
                { label: "Resume Review", href: "/tools/resume-review" },
                { label: "Tax Calculator", href: "/tools/tax-calculator" },
            ]
        },
        { label: "Community", href: "/community" },
    ];

    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                {/* Logo - Hidden on Desktop as it's in Sidebar */}
                <div className="flex items-center gap-2 md:hidden">
                    <Link href="/" className="text-xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                        TalentID
                    </Link>
                </div>

                {/* Desktop Nav - Hidden as it's in Sidebar */}
                <div className="hidden items-center gap-6">
                    {navItems.map((item) => (
                        item.children ? (
                            <DropdownMenu key={item.label}>
                                <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary text-muted-foreground outline-none">
                                    {item.label}
                                    <ChevronDown className="h-4 w-4" />
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start">
                                    {item.children.map((child) => (
                                        <DropdownMenuItem key={child.href} asChild>
                                            <Link href={child.href} className="w-full cursor-pointer flex items-center justify-between">
                                                {child.label}
                                                {child.badge && (
                                                    <span className="ml-2 bg-orange-100 text-[#FF5722] text-[10px] px-1.5 py-0.5 rounded-full font-semibold">
                                                        {child.badge}
                                                    </span>
                                                )}
                                            </Link>
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-sm font-medium transition-colors hover:text-primary text-muted-foreground"
                            >
                                {item.label}
                            </Link>
                        )
                    ))}
                </div>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-4 ml-auto">
                    <Link href="https://chat.whatsapp.com/your-group-link" target="_blank">
                        <Button className="bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full px-4 h-9 text-xs font-bold">
                            Join WhatsApp Community
                        </Button>
                    </Link>

                    {user ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="relative h-10 w-10 rounded-full bg-slate-100 hover:bg-slate-200">
                                    <Avatar className="h-10 w-10">
                                        <AvatarImage src={user.avatar} alt={user.name} />
                                        <AvatarFallback className="text-slate-600 font-bold bg-slate-200">{user.name ? user.name.charAt(0).toUpperCase() : "U"}</AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end" forceMount>
                                <div className="flex items-center justify-start gap-2 p-2">
                                    <div className="flex flex-col space-y-1 leading-none">
                                        <p className="font-medium">{user.name}</p>
                                        <p className="w-[200px] truncate text-sm text-muted-foreground">
                                            {user.email}
                                        </p>
                                    </div>
                                </div>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem asChild>
                                    <Link href={user.role === 'admin' ? "/admin" : "/profile"} className="cursor-pointer">
                                        <User className="mr-2 h-4 w-4" />
                                        <span>Profile</span>
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600 focus:text-red-600">
                                    <LogOut className="mr-2 h-4 w-4" />
                                    <span>Log out</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <>
                            <Link href="/login">
                                <Button variant="ghost">Log in</Button>
                            </Link>
                            <Link href="/signup">
                                <Button>Sign up</Button>
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Nav */}
                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Menu className="h-5 w-5" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                            <div className="flex flex-col gap-6 mt-8">
                                {navItems.map((item) => (
                                    <div key={item.label} className="flex flex-col gap-2">
                                        {item.children ? (
                                            <>
                                                <div className="text-lg font-medium">{item.label}</div>
                                                <div className="flex flex-col gap-2 pl-4 border-l-2">
                                                    {item.children.map((child) => (
                                                        <Link
                                                            key={child.href}
                                                            href={child.href}
                                                            className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                                                        >
                                                            {child.label}
                                                            {child.badge && (
                                                                <span className="bg-orange-100 text-[#FF5722] text-[10px] px-1.5 py-0.5 rounded-full font-semibold">
                                                                    {child.badge}
                                                                </span>
                                                            )}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </>
                                        ) : (
                                            <Link
                                                href={item.href}
                                                className="text-lg font-medium hover:text-primary transition-colors"
                                            >
                                                {item.label}
                                            </Link>
                                        )}
                                    </div>
                                ))}

                                <div className="h-px bg-border my-2" />

                                {user ? (
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={user.avatar} alt={user.name} />
                                                <AvatarFallback>{user.name ? user.name.charAt(0).toUpperCase() : "U"}</AvatarFallback>
                                            </Avatar>
                                            <div className="font-medium">{user.name}</div>
                                        </div>
                                        <Link href={user.role === 'admin' ? "/admin" : "/profile"} className="w-full">
                                            <Button variant="outline" className="w-full justify-start">
                                                <User className="mr-2 h-4 w-4" />
                                                Profile
                                            </Button>
                                        </Link>
                                        <Button variant="destructive" className="w-full justify-start" onClick={handleLogout}>
                                            <LogOut className="mr-2 h-4 w-4" />
                                            Log out
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="flex flex-col gap-2">
                                        <Link href="/login" className="w-full">
                                            <Button variant="outline" className="w-full">Log in</Button>
                                        </Link>
                                        <Link href="/signup" className="w-full">
                                            <Button className="w-full">Sign up</Button>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </nav>
    );
}
