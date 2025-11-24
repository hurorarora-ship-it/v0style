"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-foreground">STYLISH</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#about"
              className="text-sm font-light tracking-wide text-foreground hover:text-secondary transition-colors"
            >
              브랜드 소개
            </a>
            <a
              href="#values"
              className="text-sm font-light tracking-wide text-foreground hover:text-secondary transition-colors"
            >
              우리의 가치
            </a>
            <a
              href="#collections"
              className="text-sm font-light tracking-wide text-foreground hover:text-secondary transition-colors"
            >
              컬렉션
            </a>
            <a
              href="#contact"
              className="text-sm font-light tracking-wide text-foreground hover:text-secondary transition-colors"
            >
              문의하기
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <a
                href="#about"
                className="text-sm font-light tracking-wide text-foreground hover:text-secondary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                브랜드 소개
              </a>
              <a
                href="#values"
                className="text-sm font-light tracking-wide text-foreground hover:text-secondary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                우리의 가치
              </a>
              <a
                href="#collections"
                className="text-sm font-light tracking-wide text-foreground hover:text-secondary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                컬렉션
              </a>
              <a
                href="#contact"
                className="text-sm font-light tracking-wide text-foreground hover:text-secondary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                문의하기
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
