"use client"

import Link from "next/link"

import { useState } from "react"


const Navbar = () => {
    const [active, setActive] = useState(false)

    const handleClick = () => {
        setActive(!active)
    }

    return (
        <div className="navbar sticky top-0 bg-gray-100 z-40 py-6">
            <div className="container mx-auto px-4">
                <div className="navbar-box flex items-center justify-between">
                    <div className="logo text-3xl font-bold">
                        <h1>ngoding</h1>
                    </div>
                    <ul className={`menu top-0 z-50 flex items-center gap-12 absolute md:static  ${active ? "top-24 opacity-100" : "top-20 opacity-0"} left-1/2
                    -translate-x-1/2 md:translate-x-0 md:flex-row flex-col md:bg-transparent
                    bg-slate-700 w-full md:w-auto md:py-0 py-10 text-white md:text-black transition-all md:opacity-100 md:transition-none md:text-base text-xl`}>
                        <li>
                            <Link href={"#beranda"}>Beranda</Link>
                        </li>
                        <li>
                            <Link href={"#layanan"}>Layanan</Link>
                        </li>
                        <li>
                            <Link href={"#proyek"}>Proyek</Link>
                        </li>
                        <li>
                            <Link href={"#kontak"}>Kontak</Link>
                        </li>
                    </ul>
                    <div className="md:hidden block " onClick={() => handleClick()}>
                        <i className="ri-menu-5-line ri-2x font-bold cursor-pointer"></i>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar
