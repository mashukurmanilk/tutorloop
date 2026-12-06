import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import logo from '../assets/logo.png'

export default function Navbar() {
  return (
        <div className="navbar min-h-12 py-1 shadow-sm bg-[#24211D] text-neutral-content z-12">
        <div className="navbar-start">
        <div className="dropdown">
        <div tabIndex={0} role="button" className="btn btn-ghost btn-sm lg:hidden">
            <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
        </div>
        <ul
            tabIndex={-1}
            className="menu dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow gap-2 text-lg">
            <li className="px-4 py-2 rounded-3xl"><a>Browse Course</a></li>
            <li className="px-4 py-2 rounded-3xl"><a>About us</a></li>
            <li className="px-4 py-2 rounded-3xl"><a>Contact</a></li>
        </ul>
        </div>
        <a className="btn btn-ghost h-auto min-h-0 px-2 py-0">
            <Image
                className="h-16 w-auto object-cover scale-110"
                src={logo}
                alt="TutorLoop logo"
                priority
            />
        </a>
    </div>
    <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-lg">
        <li className="px-4 py-2 rounded-3xl"><a>Browse Course</a></li>
        <li className="px-4 py-2 rounded-3xl"><a>About us</a></li>
        <li className="px-4 py-2 rounded-3xl"><a>Contact</a></li>
        </ul>
    </div>
    <div className="navbar-end gap-2 px-5">
        <Link href="/login" className="inline-flex items-center rounded-xl border border-white/50 px-3 py-3 text-md font-semibold transition hover:bg-white hover:text-[#07152e]">Sign In</Link>
        <Link href="/signup" className="inline-flex items-center rounded-xl px-3 py-3 text-md font-semibold bg-[#1F5E5B] hover:bg-[#19837e]">
            Sign Up
        </Link>
    </div>
    </div>
  )
}
