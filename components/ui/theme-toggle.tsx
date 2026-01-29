"use client"

import { Sun, Moon } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

export default function ThemeToggle() {
    const [mounted, setMounted] = useState(false)
    const { theme, setTheme } = useTheme()

    useEffect(() => { setMounted(true) }, [])

    if (!mounted) return null

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            <div className={`transition-transform duration-300 ${theme === "dark" ? "rotate-0" : "rotate-45"}`}>
                {theme === "light" ? (
                    <Sun className="size-5" />
                ) : (
                    <Moon className="size-5" />
                )}
            </div>
        </Button>
    )
}
