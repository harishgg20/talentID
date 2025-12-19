import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram, Github } from "lucide-react";

export function Footer() {
    const socialLinks = [
        { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
        { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
        { icon: Github, href: "https://github.com", label: "GitHub" },
        { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    ];

    const footerLinks = [
        {
            title: "Platform",
            links: [
                { label: "Find Jobs", href: "/jobs" },
                { label: "Browse Companies", href: "/companies" },
                { label: "Salary Calculator", href: "/tools/tax-calculator" },
                { label: "Resume Review", href: "/tools/resume-review" },
            ],
        },
        {
            title: "Resources",
            links: [
                { label: "Blog", href: "/learning/articles" },
                { label: "DSA Roadmap", href: "/learning/dsa" },
                { label: "Interview Prep", href: "/learning/interview" },
                { label: "Community", href: "/community" },
            ],
        },
        {
            title: "Company",
            links: [
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
            ],
        },
    ];

    return (
        <footer className="w-full border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 pt-12 pb-8">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand Column */}
                    <div className="flex flex-col gap-4">
                        <Link href="/" className="text-xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent w-fit">
                            TalentID
                        </Link>
                        <p className="text-sm text-muted-foreground">
                            Empowering freshers to launch their careers with confidence. The ultimate platform for job hunting, skill building, and career growth.
                        </p>
                        <div className="flex gap-4">
                            {socialLinks.map((social) => (
                                <Link
                                    key={social.label}
                                    href={social.href}
                                    className="text-muted-foreground hover:text-primary transition-colors"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <social.icon className="h-5 w-5" />
                                    <span className="sr-only">{social.label}</span>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Links Columns */}
                    {footerLinks.map((section) => (
                        <div key={section.title} className="flex flex-col gap-3">
                            <h3 className="font-semibold">{section.title}</h3>
                            <div className="flex flex-col gap-2">
                                {section.links.map((link) => (
                                    <Link
                                        key={link.label}
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} TalentID. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="hover:text-primary">
                            Privacy
                        </Link>
                        <Link href="/terms" className="hover:text-primary">
                            Terms
                        </Link>
                        <Link href="/cookies" className="hover:text-primary">
                            Cookies
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
