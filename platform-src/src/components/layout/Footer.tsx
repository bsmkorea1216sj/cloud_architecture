import React from 'react'
import { copyright } from '@/data/siteConfig'
import '@/styles/footer.css'

interface FooterProps {
    variant?: 'light' | 'dark'
}

export const Footer: React.FC<FooterProps> = ({ variant = 'light' }) => {
    return (
        <footer className={`app-footer app-footer--${variant}`}>
            <div className="app-footer-content">
                <p className="app-footer-copyright">
                    {copyright}
                </p>
                <p className="app-footer-credit">
                    교안: 클라우드플랫폼개론(AZ-900 기반) · 실습 환경: Microsoft Azure for Students
                </p>
            </div>
        </footer>
    )
}
