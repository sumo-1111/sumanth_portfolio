import React from 'react';
import Link from 'next/link';
import * as Fa from 'react-icons/fa';
import { social } from '@/types/main';

const Socials = ({ socials }: { socials: social[] }) => {
    return (
        <section id='socials' className="fixed xl:bottom-4 xl:left-4 2xl:bottom-10 2xl:left-10 hidden lg:flex flex-col gap-3 z-20">
            {socials.map((s: social) => {
                const isExternal = s.link.startsWith('http');
                return (
                    <Link
                        href={s.link}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noreferrer' : undefined}
                        key={s.name + s.icon}
                        title={s.name}
                        aria-label={s.name}
                        className="grid place-items-center p-3 hover:animate-bounce rounded-full bg-violet-700 text-white shadow-md"
                    >
                        {
                            //@ts-ignore
                            React.createElement(Fa[`${s.icon}`] || Fa.FaLink)
                        }
                    </Link>
                );
            })}
        </section>
    );
};

export default Socials;
