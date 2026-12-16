import { social } from "@/types/main";
import Link from "next/link";
import React from "react";

export default function Footer({ socials, name }: { socials: social[]; name: string }) {
    return (
        <footer className="w-full bg-white dark:bg-grey-800 text-gray-500 dark:text-gray-300">
            <div className="xl:max-w-6xl mx-auto flex flex-col items-center justify-center py-6 px-4 gap-4 text-center">
                <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
                    <span className="text-violet-600">❤️</span>
                    {socials.map((s, i) => (
                        <React.Fragment key={s.name + i}>
                            <Link
                                href={s.link}
                                target={s.link.startsWith("http") ? "_blank" : undefined}
                                rel={s.link.startsWith("http") ? "noreferrer" : undefined}
                                className="hover:text-violet-600 transition-colors"
                            >
                                {s.name}
                            </Link>
                            {i < socials.length - 1 && <span className="mx-1">||</span>}
                        </React.Fragment>
                    ))}
                    <span className="text-violet-600">❤️</span>
                </div>

                <p className="text-sm">
                    Made with <span className="animate-pulse">❤️</span> by
                    <span className="text-violet-600"> {name}</span>
                </p>
            </div>
        </footer>
    );
}
