import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from "next/image";
import '../sass/header.scss';
const siteConfig = require('../site-config.json');

const Header = () => (
    <header className="header">
        <Link href="/">
            <h1 className={`header__logo ${(usePathname() == "/")? 'header__logo--home': ''}`}>
                <Image
                    src="/images/cabo.svg"
                    alt="Company logo image"
                    className="header__logo-img"
                    width={175}
                    height={126}
                    priority
                />
                <span className="header__logo-txt header__logo-txt--1">Cabo&apos;s</span>
                <span className="header__logo-txt header__logo-txt--2">Toys</span>
            </h1>
        </Link>
        <h2 className={`header__headline ${(usePathname() == "/")? 'header__headline--home': ''}`}>{siteConfig.tagline}</h2>
    </header>
);

export default Header;