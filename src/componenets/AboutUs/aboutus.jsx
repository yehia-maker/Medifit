
import { faArrowsUpToLine, faArrowUpFromGroundWater, faBasketballBall, faEye, faHeadphones, faMobileButton, faMoneyBill, faMoneyBill1Wave, faShippingFast } from '@fortawesome/free-solid-svg-icons'
import Rectangle123 from '../../assets/aboutus/Rectangle123.png'
import Rectangle124 from '../../assets/aboutus/Rectangle124.png'
import Rectangle125 from '../../assets/aboutus/Rectangle125.png'
import Rectangle126 from '../../assets/aboutus/Rectangle126.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Rectangle128 from '../../assets/aboutus/Rectangle128.png'
import Rectangle129 from '../../assets/aboutus/Rectangle129.png'
import Rectangle130 from '../../assets/aboutus/Rectangle130.png'
import Rectangle131 from '../../assets/aboutus/Rectangle131.png'



export default function AboutUs() {





    return (
        <>
            <section className='h-full mt-7 pt-7 overflow-hidden'>
                <h2 className="text-5xl text-center text-yellow-600 font-serif mt-5 pt-6  ">Health products you can trust</h2>
                <h2 className="text-5xl text-center text-yellow-600 font-serif mb-5 pb-5">service you deserve</h2>
                <div className="grid grid-cols-1 gap-3 md:gap-0 md:grid-cols-3 relative">
                    <figure className=''>
                        <img src={Rectangle124} alt="" className='mx-auto ' />
                    </figure>
                    <figure>
                        <img src={Rectangle123} alt="" className=' mx-auto p-4 md:p-0' />
                    </figure>
                    <figure>
                        <img src={Rectangle125} alt="" className=' mx-auto' />
                    </figure>

                </div>

            </section>

            {/* about us */}
            <section className='md:flex md:justify-evenly mt-7 mb-6'>
                <h2 className='text-center text-yellow-700 text-5xl md:text-4xl mt-8 font-bold '>About us </h2>
                <p className='text-center text-3xl  text-yellow-900 md:mt-7'>Our focus is on nurturing wellness and <br></br>empowering health for all ages well being for<br></br> people worldwide.</p>

            </section>

            {/* icons */}
            <section className='flex flex-wrap md:flex-nowrap justify-evenly items-center mt-6 pt-4 '>
                <div className="icon1 w-1/2 text-center mb-4 md:mb-0">
                    <FontAwesomeIcon icon={faShippingFast} className="text-xl text-yellow-700 pe-2" />
                    <h2 className='text-yellow-900 text-md'>free shipping</h2>
                </div>
                <div className="icon2 w-1/2 text-center mb-4 md:mb-0">
                    <FontAwesomeIcon icon={faMoneyBill} className="text-xl text-yellow-700  " />
                    <h2 className='text-yellow-900 text-md'>easy refund</h2>
                </div>
                <div className="icon3 w-1/2 text-center">
                    <FontAwesomeIcon icon={faHeadphones} className="text-xl text-yellow-700 pe-2" />
                    <h2 className='text-yellow-900 text-md'>online support</h2>
                </div>
                <div className="icon4 w-1/2 text-center">
                    <FontAwesomeIcon icon={faMoneyBill1Wave} className="text-xl text-yellow-700 pe-2" />
                    <h2 className='text-yellow-900 text-md'>flexible payment</h2>
                </div>





            </section>

            <section className='mb-7 pb-7 mt-7 pt-7'>
                <h2 className=' text-yellow-700 text-3xl md:text-4xl mt-8 font-bold ms-6 '>What to Expect When You Join  </h2>
                <h2 className=' text-yellow-700 text-3xl md:text-4xl font-bold ms-6 '>Our Team </h2>
                <div className="grid items-center grid-cols-2 md:grid-cols-3 mt-4">
                    <div className="icons mx-auto mt-5">
                        <div className="icon1 flex mb-4  md:mb-0">
                            <FontAwesomeIcon icon={faArrowsUpToLine} className="text-xl text-yellow-700 pe-2 mt-1" />
                            <h2 className='text-yellow-900 text-2xl'>Mission</h2>
                        </div>
                        <div className="icon1 flex mb-4 md:mb-0">
                            <FontAwesomeIcon icon={faBasketballBall} className="text-xl text-yellow-700 pe-2 mt-1 " />
                            <h2 className='text-yellow-900 text-2xl mb-2 '>Commitments</h2>
                        </div>
                        <div className="icon1 flex mb-4 md:mb-0">
                            <FontAwesomeIcon icon={faEye} className="text-xl text-yellow-700 pe-2 mt-1" />
                            <h2 className='text-yellow-900 text-2xl'>Mission</h2>
                        </div>

                    </div>

                    <figure>
                        <img src={Rectangle126} alt="" className='p-2 md:p-8' />
                        {/* <figcaption>
                    <p className='text-center w-full bg-red-900'>We're committed to supporting your health journey by offering valuable educational resources, wellness insights, and expert advice to help you make informed decisions.</p>

                    </figcaption> */}
                    </figure>
                    <p className='text-center w-full b md:translate-y-full md:p-4 text-gray-500'>We're committed to supporting your health journey by offering valuable educational resources, wellness insights, and expert advice to help you make informed decisions.</p>



                </div>



            </section>

            <section className=' mt-7 pt-7 md:flex md:items-center md:justify-evenly'>
                <div className="left-part text-center md:text-justify ms-5 ps-6 ">
                    <h2 className='text-yellow-800  text-3xl md:text-4xl font-serif'>Join our trustable </h2>
                    <h2 className='text-yellow-800  text-3xl md:text-4xl font-serif'>Medifit product</h2>
                    <h2 className='text-yellow-800 mb-3  text-3xl md:text-4xl font-serif'>community</h2>
                    <p className='text-yellow-950 text-lg '>Join us as we build a community where wellness<br /> is accessible, education is empowering, and <br />health is a shared journey.</p>
                    {/* button */}
                    <button type="submit" class="text-white ms-4  bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-5 py-2 text-center mt-4 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        <FontAwesomeIcon icon={faMobileButton} className="text-md pe-2" />
                        Get started
                    </button>
                </div>
                <div className="right-part grid grid-cols-2">
                    <figure>
                        <img src={Rectangle128} alt="" className='p-2 ' />
                    </figure>
                    <figure>
                        <img src={Rectangle130} alt="" className='p-2 ' />
                    </figure>
                    <figure>
                        <img src={Rectangle129} alt="" className='p-2 ' />
                    </figure>
                    <figure className='-translate-y-1/4'>
                        <img src={Rectangle131} alt="" className='p-2 mt-4 ' />
                    </figure>



                </div>

            </section>

        </>
    )
}