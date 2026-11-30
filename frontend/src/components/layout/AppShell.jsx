import { useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { useCallback, useState } from "react";

export function AppShell(){

    const location = useLocation()
    const [ paletteOpen, setPaletteOpen ] = useState(false)
    const togglePalette = useCallback(() => setPaletteOpen((prev)=> !prev), [])

    return (
        <div className="min-h-screen flex bg-bg">
            <Sidebar />
            <main className="flex-1 px-6 md:px-8 py-6 max-w-400 mx-auto w-full">
                <Topbar onOpenPalette={togglePalette} />
            </main>
        </div>
    )
}