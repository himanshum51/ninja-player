"use client";

import React from 'react'
import Image from "next/image";
import { IoIosCreate } from "react-icons/io";
import { GoSignIn } from "react-icons/go";
import { useSession, signIn, signOut } from "next-auth/react"
import { GoSignOut } from "react-icons/go";
const Header = () => {
    const { data: session } = useSession();

    console.log(session);

    return (
        <div className='flex justify-between p-5 border-b-2 border-gray-200'>

            {/* Logo + Text */}
            <div className='flex items-center gap-2'>
                <img
                    src="/logo2.png"
                    alt="Logo"
                    className="h-10 w-10"
                />

                <h1 className='text-xl font-bold text-black'>
                    Ninja Players
                </h1>
            </div>

            {/* Right Section */}
            <div className='flex gap-4 items-center'>

                <button className='bg-black p-2 px-3 text-white rounded-full'>
                    <span className='hidden sm:block'>Create Post</span>
                    <IoIosCreate className='sm:hidden' />
                </button>

                {!session ? (
                    <button
                        onClick={() => signIn()}
                        className='bg-white p-2 px-3 text-gray-500 rounded-full border-[1px]'
                    >
                        <span className='hidden sm:block'>Sign In</span>
                        <GoSignIn className='sm:hidden' />
                    </button>
                ) : (
                    <button
                        onClick={() => signOut()}
                        className='bg-white p-2 px-3 text-gray-500 rounded-full border-[1px]'
                    >
                        <span className='hidden sm:block'>Sign Out</span>
                        <GoSignOut className='sm:hidden' />
                    </button>
                )}

                <Image
                    src={session?.user?.image || "/user.png"}
                    width={35}
                    height={35}
                    alt="User"
                    className='rounded-full'
                />
            </div>
        </div>
    )
}

export default Header