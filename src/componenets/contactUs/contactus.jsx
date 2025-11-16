import { faMobile, faMobilePhone, faShoppingBag } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Contactus() {

    return (
        <>
            <section className="overflow-hidden mt-7 pt-7">
                <h2 className="text-yellow-900 text-2xl mb-3 font-semibold text-center mt-7 pt-2  mx-auto md:text-5xl">Contact Us
                    <span> <FontAwesomeIcon icon={faMobilePhone} className=" text-black" />
                    </span>
                </h2>
                <p className="text-gray-700 text-center">have question or need support? Get in touch with our team -</p>
                <p className="text-gray-700 text-center mb-5">we are here to help</p>
                <form class=" mx-auto w-1/2 mt-3 ">
                    <div className="md:flex md:gap-6 md:justify-center md:py-4">
                        <div class="mb-5 md:w-1/2 ">
                            <label for="fullName" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"> FullName</label>
                            <input type="fullName" id="fullName" class="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full py-3 px-4 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light" placeholder="" required />
                        </div>
                        <div class="mb-5 md:w-1/2">
                            <label for="email" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"> Email</label>
                            <input type="email" id="email" class="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light" placeholder="" required />
                        </div>
                    </div>
                    <div className="md:flex md:gap-6 md:justify-center">
                        <div class="mb-5 md:w-1/2">
                            <label for="phone" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"> Phone Number</label>
                            <input type="phone" id="phone" class="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light" placeholder="" required />
                        </div>
                        <div class="mb-5 md:w-1/2">
                            <label for="schedule" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Schedule to receive call</label>
                            <input type="schedule" id="schedule" class="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light" placeholder="" required />
                        </div>
                    </div>
                    <label for="message" class="block mb-2 w-full mx-auto text-sm font-medium text-gray-900 dark:text-white"> Message</label>
                    <textarea id="message" rows="4" class="block md:py-12 w-full mx-auto text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Leave a comment..."></textarea>
                    <button type="submit" class="text-white  mt-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-6 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-2" />
                        submit
                    </button>
                </form>



            </section>

            <section>

             <div className="md:flex justify-evenly mt-4 pt-6">
                   <div className="questions mt-3 ">
                    <h2 className="text-yellow-900 text-2xl  font-semibold text-center mt-4  mx-auto md:text-5xl">Frequently Asked</h2>
                <h2 className="text-yellow-900 text-2xl mb-5 font-semibold  mt-1  mx-auto md:text-5xl">Questions</h2>
                </div>
                <div className="questions">
                    <div className="div border border-yellow-900 p-3 font-semibold mb-5 m-2 rounded-md">
                        <h5 className=" ">What products do u offer?</h5>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, maxime!</p>
                    </div>
                    <h3 className="border border-yellow-900 p-1 font-semibold mb-5 m-2 rounded-md">How can i place an order?</h3>
                    <h3 className="border border-yellow-900 p-1 font-semibold mb-5 m-2 rounded-md">Do you provide home delivery?</h3>
                    <h3 className="border border-yellow-900 p-1 font-semibold mb-5 m-2 rounded-md">Can i return exchange product?</h3>


                </div>
             </div>

            </section>











        </>
    )
}