import { motion } from "motion/react";
import { createContext, useContext } from "react";

const TabsCtx = createContext(null)

export function Tabs({ value, onValueChange, children, className }){
    return (
        <TabsCtx.Provider value={{ value, onValueChange }}>
            <div className={`${className}`}> {children} </div>
        </TabsCtx.Provider>
    )
}

export function TabsList({ children, className }){
    return (
        <div
            className={`inline-flex items-center gap-1 bg-surface-2 border border-border p-1 rounded-full ${className}`}
        > {children} </div>
    )
}

export function TabsTrigger({ value, children, className }){
    const ctx = useContext(TabsCtx)
    const active = ctx.value === value

    return (
        <button
            onClick={()=>ctx.onValueChange(value)}
            className={`relative px-3.5 h-8 text-xs font-medium rounded-full transition-colors ${
                active ? 'text-bg' : 'text-ink-muted hover:text-ink cursor-pointer'
            } ${className}`}
        >
            {active && (
                <motion.div
                    layoutId="tab-active"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: 'spring', duration: 0.4, bounce: 0.2 }}
                ></motion.div>
            )}
            <span className="relative z-10"> {children} </span>
        </button>
    )
}

export function TabsContent({ value, children, className }){
    const ctx = useContext(TabsCtx)
    if(ctx.value !== value) return null
    return (
        <div className={`${className}`} >
            {children}
        </div>
    )
}