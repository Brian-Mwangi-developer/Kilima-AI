import AuthSideVisual from "@/components/auth/auth-side-visuals";


export default async function AuthLayout({
    children,
}: { children: React.ReactNode }) {

    return (
        <main className="relative w-full flex flex-col h-screen">
            <div className="flex-1">
                <div className="flex min-h-screen w-full">
                    <div className="hidden lg:flex lg:w-1/2 bg-muted border-r flex-col relative">
                        <AuthSideVisual />
                        <div className="flex-1" />
                    </div>
                    <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
                        <div className="w-full max-w-md">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
