import protein1 from '../../assets/protein1.png'
import Rectangle130 from "../../assets/aboutus/Rectangle130.png"
import Rectangle131 from "../../assets/aboutus/Rectangle131.png"
import homeBackground2 from '../../assets/homeBackground2.png'
import homeBackground3 from '../../assets/homeBackground3.png'
import faceWash from '../../assets/faceWash.png'
import medicalMask from '../../assets/medicalMask.png'
import handSanitizer from '../../assets/handSanitizer.png'
import microscope from '../../assets/microscope.png'
import pulseoximeter from '../../assets/pulseoximeter.png'
import seirum from '../../assets/seirum.png'
import { useState } from 'react'
import { faShoppingBag } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function Shop() {
    const [query, setQuery] = useState("");

    const products = [
        { name: "protein1", price: "100Eg", image: protein1 },
        { name: "protein1", price: "200Eg", image: Rectangle130 },
        { name: "protein1", price: "300Eg", image: Rectangle131 },
        { name: "faceWash", price: "250Eg", image: faceWash },
        { name: "seirum", price: "400Eg", image: seirum },
        { name: "medicalMask", price: "200Eg", image: medicalMask },
        { name: "microscope", price: "150Eg", image: microscope },
        { name: "handSanitizer", price: "300Eg", image: handSanitizer },
        { name: "pulseoximeter", price: "300Eg", image: pulseoximeter },
        { name: "medifit", price: "300Eg", image: homeBackground2 },

    ];

    const filteredProducts = products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
    );


    return (
        <>
            <section className=' mt-7 pt-7'>
                <h2 className='text-yellow-900 text-center font-serif text-4xl mt-6'>All products</h2>

                <form class="max-w-md mx-auto mt-3">
                    <label for="default-search" class="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">Search</label>
                    <div class="relative">
                        <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                            </svg>
                        </div>
                        <input
                            type="search"
                            id="default-search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            class="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                            placeholder="Search Here..."
                            required
                        />
                        <button type="submit" class="text-white absolute end-2.5 bottom-2.5 bg-yellow-700 hover:bg-yellow-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Search</button>
                    </div>
                </form>
                <div className="home grid lg:grid-cols-5 lg:gap-3 mt-7 md:grid-cols-3 gap-y-2 ">
                    {filteredProducts.map((product, index) => (
                        <div key={index} className="content grid-col-span-2 w-3/4 mx-auto md:w-full text-center h-full">
                            <div className="group details relative bg-slate-400 rounded-lg h-full">
                                <img src={product.image} alt={product.name} className="p-3 mx-auto h-64" />
                                <h2 className='text-yellow-900 text-lg font-semibold'>{product.name}</h2>
                                <p>{product.price}</p>
                                <button type="submit" class="text-white ms-4 mt-3 mb-2 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-2 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                                    <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-2" />
                                    Add to cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </section>
        </>
    )
}