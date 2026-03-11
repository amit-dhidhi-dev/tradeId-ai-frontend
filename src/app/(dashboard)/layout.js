import Sidebar from '@/components/layout/Sidebar'
import Topbar from '@/components/layout/Topbar'

export default function DashboardLayout({ children }) {
    return (
        <div className="flex min-h-screen bg-tradeiq-base relative overflow-hidden">
            {/* Background Layering */}
            <div className="absolute inset-0 bg-mesh opacity-50 pointer-events-none" />
            <div className="absolute inset-0 bg-dot-grid opacity-20 pointer-events-none" />

            {/* Glass Blur Accents */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-tradeiq-primary/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-tradeiq-secondary/10 rounded-full blur-[120px] pointer-events-none" />

            <Sidebar />

            <div className="flex-1 flex flex-col relative z-20 w-full overflow-hidden">
                <Topbar />
                <main className="flex-1 overflow-y-auto w-full custom-scrollbar">
                    <div className="p-6 md:p-10 max-w-[1700px] mx-auto animate-in">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}
