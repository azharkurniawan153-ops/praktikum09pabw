import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { BookOpen, ClipboardList, LayoutGrid, Users } from 'lucide-react';
import AppLogo from './app-logo';

// Menu untuk semua role
const menuUmum: NavItem[] = [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutGrid },
    { title: 'Buku', href: '/buku', icon: BookOpen },
    { title: 'Peminjaman', href: '/peminjaman', icon: ClipboardList },
];

// Menu khusus admin
const menuAdmin: NavItem[] = [{ title: 'Manajemen User', href: '/users', icon: Users }];

export function AppSidebar() {
    // role dikirim dari HandleInertiaRequests (shared props)
    const { auth } = usePage<{ auth: { role?: string } }>().props;
    const items = auth.role === 'admin' ? [...menuUmum, ...menuAdmin] : menuUmum;

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={items} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
