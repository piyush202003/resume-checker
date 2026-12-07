import { Sparkles } from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";

export function KeepSharpCard(){
    return (
        <Card className='h-full flex flex-col items-center text-center'>
            <div className="size-14 rounded-2xl bg-accent-soft text-accent-strong flex items-center justify-center mb-3">
                <Sparkles size={22} />
            </div>

            <div className="font-display text-base font-semibold tracking-tight ">
                Keep sharpening
            </div>

            <p className="text-xs text-ink-muted mt-1 max-w-44">
                Re-run analysis weekly. New roles bring new keyword targets.
            </p>

            <Button variant='accent' size='sm' className='mt-4'>
                Re-analyze
            </Button>
        </Card>
    )
}