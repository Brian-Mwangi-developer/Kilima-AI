import { AppSidebar } from "@/components/app-sidebar"
import { SidebarProvider } from "@/components/ui/sidebar"
import { ReactNode } from "react"

const DashboardLayout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="flex min-h-screen bg-gray-50">
            <SidebarProvider>
            <AppSidebar />
            <div className="flex flex-col flex-1">
                {/* Header */}
                <header className="h-16 flex items-center px-6 bg-white shadow-sm border-b">
                    <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
                </header>
                {/* Main Content */}
                <main className="flex-1 p-8">{children}</main>
            </div>
            </SidebarProvider>
        </div>
    )
}

export default DashboardLayout