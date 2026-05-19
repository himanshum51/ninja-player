
"use client"
import React, { use } from 'react'
import { useState } from 'react'

const Search = () => {
    const [search, setSearch] = useState("")

    return (
        <div className='mt-6'>
            <form className='max-w-2xl mx-auto'>

                <label
                    htmlFor="search"
                    className="mb-2 text-sm font-medium text-gray-900 sr-only"
                >
                    Search
                </label>

                <div className="relative">

                    {/* Search Icon */}
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <svg
                            className="w-5 h-5 text-gray-400"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeWidth="2"
                                d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                            />
                        </svg>
                    </div>

                    {/* Input */}
                    <input
                        type="search"
                        id="search"
                        className="block w-full p-4 pl-10 text-sm text-gray-900 border border-gray-300 rounded-full bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        placeholder="Search players near you..."
                        required
                         onChange={(e) => {
                            setSearch(e.target.value)
                        }}
                    />

                    {/* Button */}
                    <button
                        type="submit"
                        className="absolute right-2 bottom-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-full text-sm px-5 py-2"
                    >
                        Search
                    </button>

                </div>
            </form>
        </div>
    )
}

export default Search