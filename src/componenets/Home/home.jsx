import { faHeart, faHeartbeat, faMobileButton, faPills, faShoppingBag, faTree } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import homeBackground1 from '../../assets/homeBackground1.png'
import homeBackground2 from '../../assets/homeBackground2.png'
import homeBackground3 from '../../assets/homeBackground3.png'
import faceWash from '../../assets/faceWash.png'
import medicalMask from '../../assets/medicalMask.png'
import handSanitizer from '../../assets/handSanitizer.png'
import microscope from '../../assets/microscope.png'
import pulseoximeter from '../../assets/pulseoximeter.png'
import seirum from '../../assets/seirum.png'
import protein1 from '../../assets/protein1.png'
import protein2 from '../../assets/protein2.png'
import medicaldevice from '../../assets/medicalStore/medicaldevice.png'
import medicaldevice2 from '../../assets/medicalStore/medicaldevice 2.png'
import medicaldevice3 from '../../assets/medicalStore/medicaldevice 3.png'
import blueasthma from '../../assets/medicalStore/blueasthma.png'
import bottlepills1 from '../../assets/medicalStore/bottlepills1.png'
import bottlepills2 from '../../assets/medicalStore/bottlepills 2.png'
import medicinead1 from '../../assets/medicalStore/medicinead1.png'
import healthcare from '../../assets/medicalStore/healthcare.png'
import medicalgloves from '../../assets/medicalStore/medicalgloves.png'
import youngwoman from '../../assets/youngwoman.png'
import man1 from '../../assets/happyclients/man1.png'
import man2 from '../../assets/happyclients/man2.png'
import man3 from '../../assets/happyclients/man3.png'
import girl1 from '../../assets/happyclients/girl1.png'
import pillbox from '../../assets/followus/pillbox.png'
import capsuleherbal from '../../assets/followus/capsuleherbal.png'
import pillspremium from '../../assets/followus/pillspremium.png'
import surface from '../../assets/followus/surface.png'


























export default function Home() {

    <section className="md:flex h-screen md:items-center md:justify-center overflow-hidden">
  <div className="left-section w-1/2 h-52 ps-8 ms-7 mb-7 pb-6">
    <h2 className="font-bold text-5xl text-yellow-600 mt-1 ms-3">Your trusted</h2>
    <h2 className="font-bold text-5xl text-yellow-600 mt-1 ms-3"> care now </h2>
    <h2 className="font-bold text-5xl text-yellow-600 mt-1 ms-3"> and always</h2>
    <p className="text-yellow-500 mt-4">for the best results, align your health needs with your medication plan.</p>
    <button type="submit" class="text-white ms-4 mt-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
      <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-2" />
      Shop now
    </button>
  </div>

<div className="right-section bg w-1/2 h-52 relative me-7">
  {/* Image 1 in front */}
  <figure className="relative z-10 animate-bounceDrop [animation-delay:0s]">
    <img
      src={homeBackground1}
      alt=""
      className="w-1/2 h-1/2 mx-auto"
    />
    <figcaption className="absolute top-1/2 right-1/2 translate-x-9">
      <h1 className="text-yellow-700 text-lg font-serif">Medifit</h1>
    </figcaption>
  </figure>

  {/* Image 2 behind */}
  <figure className="absolute left-1/4 top-1/2 -translate-x-1/4 -translate-y-2 z-0 animate-bounceDrop [animation-delay:0.2s]">
    <img
      src={homeBackground3}
      alt=""
      className="w-1/2 h-1/2 mx-auto p-4"
    />
  </figure>

  {/* Image 3 behind */}
  <figure className="absolute right-1/2 top-1/2 translate-x-full z-0 animate-bounceDrop [animation-delay:0.4s]">
    <img
      src={homeBackground2}
      alt=""
      className="w-1/2 h-1/2 mx-auto p-6"
    />
  </figure>
</div>


</section>



    return (
        <>
        <section className=" mt-5 pt-5  md:flex h-screen md:items-center md:justify-center md:mt-0 md:pt-0">
             <div className="left-section text-center  md:w-1/2 md:h-52 md:ps-8 md:ms-7 md:mb-7 md:pb-6">
                    <div className="flex mt-6 text-center">
                        <h2 className="font-bold text-5xl text-yellow-600 mt-1 ">Your trusted care now and always</h2>
                    {/* <h2 className="font-bold text-5xl text-yellow-600 mt-1 "> care now </h2>
                    <h2 className="font-bold text-5xl text-yellow-600 mt-1 m"> and always</h2> */}
                    </div>
                    <p className="text-yellow-500 mt-4 text-center">for the best results, align your health needs with your medication plan.</p>
                    <button type="submit" class="text-white  mt-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-3/4 sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-2" />
                        Shop now
                    </button>
                </div>
                <div className="right-section relative me-7 md:w-1/2 md:h-52 ">
                    {/* Image 1 in front */}
                    <figure className="relative z-10 mt-5">
                        <img
                            src={homeBackground1}
                            alt=""
                            className="w-3/5 h-1/2 mx-auto translate-x-4 md:w-1/2 md:-translate-y-2   md:translate-x-1 "
                        />
                        <figcaption className="absolute top-1/2 right-1/2 translate-x-11 md:translate-x-9 " >
                            <h1 className="text-yellow-700 text-lg font-serif">Medifit</h1>
                        </figcaption>
                    </figure>

                    {/* Image 2 behind */}
                    <figure className="p- absolute left-1/4 top-1/4 md:top-1/2 -translate-x-1/3 -translate-y-1/5  md:-translate-x-1/4 md:-translate-y-1 z-0">
                        <img
                            src={homeBackground3}
                            alt=""
                            className="w-1/2 h-1/2 mx-auto p-4"
                        />
                    </figure>
                    {/* Image 2 behind */}
                    <figure className="p absolute right-1/2  top-1/2 translate-x-full -translate-y-1/3 md:-translate-y-0 z-0">
                        <img
                            src={homeBackground2}
                            alt=""
                            className="w-1/2 h-1/2 mx-auto p-4"
                        />
                    </figure>
                </div>

        </section>
       
            
            {/* shop by category */}

            <section className="mb-5">
                <h2 className="text-3xl text-center text-yellow-600 font-serif mb-7 pb-7">Shop by category</h2>
                <div className="icons flex justify-evenly items-center mt-7 mb-8 pt-7 text-center ">
                    <div className="medicine-icon">
                        <FontAwesomeIcon icon={faPills} className="text-lg p-3 border-4 text-center shadow-sm shadow-yellow-500 border-yellow-700 rounded-full h-8 w-8" />
                        <h5>medicine</h5>
                        <h6 className="text-gray-500">25 item</h6>
                    </div>
                    <div className="medicine-icon">
                        <FontAwesomeIcon icon={faHeart} className="text-lg p-3 border-4 text-center shadow-sm shadow-yellow-500 border-yellow-700 rounded-full h-8 w-8" />
                        <h5>health care</h5>
                        <h6 className="text-gray-500">15 item</h6>

                    </div>
                    <div className="medicine-icon">
                        <FontAwesomeIcon icon={faTree} className="text-lg p-3 border-4 text-center shadow-sm shadow-yellow-500 border-yellow-700 rounded-full h-8 w-8" />
                        <h5>beauty care</h5>
                        <h6 className="text-gray-500">30 item</h6>

                    </div>
                    <div className="medicine-icon">
                        <FontAwesomeIcon icon={faHeartbeat} className="text-lg p-3 border-4 text-center shadow-sm shadow-yellow-500 border-yellow-700 rounded-full h-8 w-8" />
                        <h5>fitness</h5>
                        <h6 className="text-gray-500">20 item</h6>

                    </div>
                    <div className="medicine-icon">
                        <FontAwesomeIcon icon={faShoppingBag} className="text-lg p-3 border-4 text-center shadow-sm shadow-yellow-500 border-yellow-700 rounded-full h-8 w-8" />
                        <h5>medicine</h5>
                        <h6 className="text-gray-500">20 item</h6>

                    </div>

                    {/* <FontAwesomeIcon icon={faShoppingBag} className="text-lg p-3 border-4 text-center shadow-sm border-yellow-700 rounded-full h-8 w-8" />
                    <FontAwesomeIcon icon={faShoppingBag} className="text-lg p-3 border-4 text-center shadow-sm border-yellow-700 rounded-full h-8 w-8" />
                    <FontAwesomeIcon icon={faShoppingBag} className="text-lg p-3 border-4 text-center shadow-sm border-yellow-700 rounded-full h-8 w-8" /> */}


                </div>
                <div className="flex flex-col items-center md:flex-row justify-center mx-auto md:mt-9 md:pt-9 md:justify-between md:px-6">
                    <div className="hand flex md:ms-5 mt-7">
                        <div className="left-part ms-5">
                            <button type="submit" class="text-white ms-4 mt-4 mb-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-4 py-1 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                                santizer
                            </button>
                            <h2 className="text-2xl">hand sanitizer </h2>
                            <h2 className="text-2xl"> collection</h2>

                            <div class="relative z-0 w-full mb-5 group">
                                <input type="text" name="text" id="text" class="block py-2.5 px-0 w-1/2 text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
                                <label for="text" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                    <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-1" />

                                    shop now
                                </label>
                            </div>
                        </div>
                        <figure className="right-part mb-4">
                            <img src={handSanitizer} alt="" className="w-32 " />
                        </figure>
                    </div>
                    <div className="hand flex ms-5 mt-7">
                        <div className="left-part ms-5">
                            <button type="submit" class="text-white ms-4 mt-4 mb-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-4 py-1 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                                top deals
                            </button>
                            <h2 className="text-2xl">face wash sale</h2>
                            <h2 className="text-2xl"> collection</h2>

                            <div class="relative z-0 w-full mb-5 group">
                                <input type="text" name="text" id="text" class="block py-2.5 px-0 w-1/2 text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
                                <label for="text" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                    <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-1" />

                                    discover now
                                </label>
                            </div>
                        </div>
                        <figure className="right-part mb-4">
                            <img src={faceWash} alt="" className="w-32 " />
                        </figure>
                    </div>
                    <div className="hand flex ms-5 mt-7">
                        <div className="left-part ms-5">
                            <button type="submit" class="text-white ms-4 mt-4 mb-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-4 py-1 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                                face mask
                            </button>
                            <h2 className="text-2xl">face mask deals</h2>
                            <h2 className="text-2xl">save up to 50% </h2>

                            <div class="relative z-0 w-full mb-5 group">
                                <input type="text" name="text" id="text" class="block py-2.5 px-0 w-1/2 text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
                                <label for="text" class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-8 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                                    <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-1" />

                                    discover now
                                </label>
                            </div>
                        </div>
                        <figure className="right-part mb-4">
                            <img src={medicalMask} alt="" className="w-32 " />
                        </figure>
                    </div>

                </div>

            </section>

            {/* latest health product */}
            <section>
                <h2 className="text-3xl text-center text-yellow-600 font-serif mt-7 pt-7 mb-4 pb-5">latest health product</h2>
                <div className="flex flex-col md:flex-row justify-center items-center">
                    <div className="microscope   w-3/4 text-center ">
                        <button type="submit" class="text-white mt-4 mb-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-3 py-1 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                            save
                        </button>
                        <figure>
                            <img src={microscope} alt="microscope" className=" mx-auto" />
                            {/* <button type="submit" class="text-white  bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto  text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-2" />
                        Shop now
                    </button> */}
                            <figcaption>
                                <h2 className="ms-4 mt-2 font-serif text-yellow-800">Microscope</h2>
                                <h5 className="text-gray-500">400Eg</h5>
                            </figcaption>

                        </figure>


                    </div>
                    <div className="pulse p-4 w-3/4 text-center ">
                        <button type="submit" class="text-white ms mt-4 mb-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-3 py-1 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                            save 10%
                        </button>
                        <figure>
                            <img src={pulseoximeter} alt="microscope" className=" p-4 mx-auto" />
                            {/* <button type="submit" class="text-white  bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto  text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-2" />
                        Shop now
                    </button> */}
                            <figcaption>
                                <h2 className="ms-4 mt-2 font-serif text-yellow-800">Pulse oximeter</h2>
                                <h5 className="text-gray-500">400Eg
                                    <span className="ms-5 line-through">300EG</span>
                                </h5>
                            </figcaption>

                        </figure>


                    </div>
                    <div className="seirum p-4 w-3/4 text-center ">
                        {/* <button type="submit" class="text-white  mt-4 mb-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-3 py-1 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                            save 10%
                        </button> */}
                        <figure>
                            <img src={seirum} alt="microscope" className="p-4 mx-auto" />
                            {/* <button type="submit" class="text-white  bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto  text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-2" />
                        Shop now
                    </button> */}
                            <figcaption>
                                <h2 className="ms-4 mt-2 font-serif text-yellow-800">Pulse oximeter</h2>
                                <h5 className="text-gray-500">400Eg
                                    <span className="ms-5 line-through">300EG</span>
                                </h5>
                            </figcaption>

                        </figure>


                    </div>
                    <div className="protein p-4  w-3/4 text-center ">
                        <button type="submit" class="text-white ms-4 mt-4 mb-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-3 py-1 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                            new
                        </button>
                        <div className=" bg w-1/2 h-52 relative  mx-auto ">
                            {/* Image 1 in front */}
                            <figure className="relative z-10">
                                <img
                                    src={protein1}
                                    alt=""
                                    className=" mx-auto  translate-x-2 "
                                />

                            </figure>
                            {/* Image 2 behind */}
                            <figure className="p- absolute  top-1/4 right-0 -translate-y-2  -translate- z-0">
                                <img
                                    src={protein2}
                                    alt=""
                                    className=""
                                />
                            </figure>
                            <figcaption>
                                <h2 className="ms-4 mt-2 font-serif text-yellow-800">high protein</h2>
                            </figcaption>
                        </div>




                    </div>
                </div>


            </section>

            {/* explore our store collection */}
            <section>
                <h2 className="text-3xl text-center text-yellow-600 font-serif mb-7 pb-7 mt-7 pt-7">explore our store collection</h2>
                <div className="flex md:flex-wrap flex-col md:flex-row justify-center items-center">
                    <div className="b1-medicine p-4 w-3/4 md:w-1/4 text-center ">
                        {/* <button type="submit" class="text-white  mt-4 mb-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-3 py-1 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                            save 10%
                        </button> */}
                        <figure className="">
                            <div className="relative">
                                <img src={medicinead1} alt="b1-medicine" className="p-4 mx-auto relative "

                                />
                                <div className="absolute text-yellow-700 font-serif top-1/2 translate-x-1/4 left-1/4 md:ms-4 ">
                                    <p>medifit</p>
                                </div>
                                <div className="absolute text-yellow-700 font-serif top-1/2 translate-x-1/4 me-2 md:me-1 right-1/3 text-sm">
                                    <p>medifit</p>
                                </div>
                            </div>
                            {/* <button type="submit" class="text-white  bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto  text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-2" />
                        Shop now
                    </button> */}

                            <figcaption>
                                <h2 className="ms-4 mt-2 font-serif text-yellow-800">Pulse oximeter</h2>
                                <h5 className="text-gray-500">400Eg
                                    <span className="ms-5 line-through">300EG</span>
                                </h5>
                            </figcaption>

                        </figure>


                    </div>
                    <div className="cardiograph p-4 w-3/4 md:w-1/4 text-center ">
                        {/* <button type="submit" class="text-white  mt-4 mb-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-3 py-1 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                            save 10%
                        </button> */}
                        <figure>
                            <img src={medicaldevice} alt="cardiograph" className="p-4 mx-auto" />
                            {/* <button type="submit" class="text-white  bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto  text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-2" />
                        Shop now
                    </button> */}
                            <figcaption>
                                <h2 className="ms-4 mt-2 font-serif text-yellow-800">ECG cardiograph</h2>
                                <h5 className="text-gray-500">400Eg
                                    {/* <span className="ms-5 line-through">300EG</span> */}
                                </h5>
                            </figcaption>

                        </figure>


                    </div>
                    <div className="tonometer p-4 w-3/4 md:w-1/4 text-center ">
                        {/* <button type="submit" class="text-white  mt-4 mb-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-3 py-1 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                            save 10%
                        </button> */}
                        <figure>
                            <img src={medicaldevice2} alt="tonometer" className="p-4 mx-auto" />
                            {/* <button type="submit" class="text-white  bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto  text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-2" />
                        Shop now
                    </button> */}
                            <figcaption>
                                <h2 className="ms-4 mt-2 font-serif text-yellow-800">Tonometer</h2>
                                <h5 className="text-gray-500">400Eg
                                    {/* <span className="ms-5 line-through">300EG</span> */}
                                </h5>
                            </figcaption>

                        </figure>


                    </div>
                    <div className="blod-meter p-4 w-3/4 md:w-1/4 text-center ">
                        {/* <button type="submit" class="text-white  mt-4 mb-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-3 py-1 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                            save 10%
                        </button> */}
                        <figure>
                            <img src={medicaldevice3} alt="blod-meter" className="p-4 mx-auto" />
                            {/* <button type="submit" class="text-white  bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto  text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-2" />
                        Shop now
                    </button> */}
                            <figcaption>
                                <h2 className="ms-4 mt-2 font-serif text-yellow-800">blod gulcose meter</h2>
                                <h5 className="text-gray-500">400Eg
                                    {/* <span className="ms-5 line-through">300EG</span> */}
                                </h5>
                            </figcaption>

                        </figure>


                    </div>
                    <div className="medicalgloves p-4 w-3/4 md:w-1/4 text-center ">
                        {/* <button type="submit" class="text-white  mt-4 mb-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-3 py-1 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                            save 10%
                        </button> */}
                        <figure>
                            <img src={medicalgloves} alt="medicalgloves" className="p-4 mx-auto" />
                            {/* <button type="submit" class="text-white  bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto  text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-2" />
                        Shop now
                    </button> */}
                            <figcaption>
                                <h2 className="ms-4 mt-2 font-serif text-yellow-800">Medical gloves</h2>
                                <h5 className="text-gray-500">100Eg
                                    {/* <span className="ms-5 line-through">300EG</span> */}
                                </h5>
                            </figcaption>

                        </figure>


                    </div>
                    <div className="healthcare p-4 w-3/4 md:w-1/4 text-center ">
                        {/* <button type="submit" class="text-white  mt-4 mb-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-3 py-1 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                            save 10%
                        </button> */}
                        <figure>
                            <img src={healthcare} alt="healthcare" className="p-4 mx-auto" />
                            {/* <button type="submit" class="text-white  bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto  text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-2" />
                        Shop now
                    </button> */}
                            <figcaption>
                                <h2 className="ms-4 mt-2 font-serif text-yellow-800">Medical gloves</h2>
                                <h5 className="text-gray-500">250Eg
                                    {/* <span className="ms-5 line-through">300EG</span> */}
                                </h5>
                            </figcaption>

                        </figure>


                    </div>
                    <div className="blueasthma p-4 w-3/4 md:w-1/4 text-center ">
                        {/* <button type="submit" class="text-white  mt-4 mb-4 bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-3 py-1 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                            save 10%
                        </button> */}
                        <figure>
                            <img src={blueasthma} alt="blueasthma" className="p-4 mx-auto" />
                            {/* <button type="submit" class="text-white  bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto  text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        <FontAwesomeIcon icon={faShoppingBag} className="text-md pe-2" />
                        Shop now
                    </button> */}
                            <figcaption>
                                <h2 className="ms-4 mt-2 font-serif text-yellow-800">Medical gloves</h2>
                                <h5 className="text-gray-500">50Eg
                                    {/* <span className="ms-5 line-through">300EG</span> */}
                                </h5>
                            </figcaption>

                        </figure>


                    </div>
                    <div className="multiVaitamin p-4 w-3/4 md:w-1/4 text-center ">

                        <div className=" bg w-1/2 h-52 relative  mx-auto ">
                            {/* Image 1 in front */}
                            <figure className="relative z-10 ">
                                <img
                                    src={bottlepills1}
                                    alt="multiVaitamin"
                                    className=" mx-auto  translate-x-2 "
                                />
                                <span className="absolute inset-0 ms-3 mt-4 flex items-center justify-center text-yellow-700 text-md font-serif">
                                    Medifit
                                </span>
                            </figure>
                            {/* Image 2 behind */}
                            <figure className="p- absolute  top-1/4 right-1/4 translate-x-3/4 -translate-y-5   z-0">
                                <img
                                    src={bottlepills2}
                                    alt="multiVaitamin"
                                    className=""
                                />
                                <span className="absolute inset-0 ms-1 mt-5 rotate-12 flex items-center justify-center text-yellow-700 text-sm font-serif">
                                    Medifit
                                </span>
                            </figure>
                            <figcaption>
                                <h2 className="ms-4 mt-2 font-serif text-yellow-800">multiVaitamin</h2>
                                <h5 className="text-gray-500 ">400Eg
                                </h5>
                            </figcaption>
                        </div>




                    </div>


                </div>
            </section>

            {/* newsletter */}
            <section className="mt-7 pt-7">
                <div className="md:flex md:items-center">
                    <div className="md:left-part md:w-1/2  ">
                        <figure className="p-7">
                            <img src={youngwoman} alt="youngwoman" className="w-full p-7 mx-auto" />
                        </figure>

                    </div>
                    <div className="right-part md:w-1/2 text-center">
                        <h5 className="font-serif text-gray-500 mt-3 mb-2">join our newsletter</h5>
                        <p className="text-2xl md:text-4xl md:mb-3 md:mt-4  text-yellow-700 font-serif">Sign Up for an instant </p>
                        <p className="text-2xl md:text-4xl md:mb-3 md:mt-4 text-yellow-700 font-serif">15% Discount</p>
                        <div className="flex justify-center">
                            {/* input */}
                            <div>
                                <input type="text" id="first_name" class="bg-gray-50 border px-9 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2 mt-4 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter Email" required />
                            </div>
                            <button type="submit" class="text-white ms-4  bg-yellow-600 hover:bg-yellow-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto px-5 py-2 text-center mt-4 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                                <FontAwesomeIcon icon={faMobileButton} className="text-md pe-2" />
                                Sign up
                            </button>
                        </div>
                    </div>

                </div>
            </section>

            {/* our happy client */}
            <section>
                <h1 className="text-3xl text-center text-yellow-600 font-serif mb-4 pb-7 mt-7 pt-7">Our happy clients </h1>
                <div className="paragraph p-4 text-center relative bg-slate-200">
                    <p className="text-lg mt-7 pt-6 md:pt-0 "><span className="text-7xl ms-7 top-0 absolute left-0 text-gray-500">؛؛</span> I’m so impressed with this online medical store. The product selection is extensive and the prices are great. I found
                    </p>
                    <p>everything i needed in one place. The ordering process was easy, delivery was prompt, and the items arrived in perfect
                    </p>
                    <p> condition. Plus, the customer service team was incredibly helpful.</p>
                </div>
                <div className="flex justify-center flex-wrap items-center md:flex-nowrap  p-4 mt-4">
                    <div className="w-1/2 flex  ">
                        <figure>
                            <img src={man1} alt="man" className="h-12 w-12 rounded-full" />
                        </figure>
                        <div className="div">
                            <h2 className="ms-3 text-yellow-700">James wilson</h2>
                            <h5 className="ms-3 text-gray-400">manager</h5>
                        </div>

                    </div>
                    <div className="w-1/2 flex ">
                        <figure>
                            <img src={man2} alt="man" className="h-12 w-12 rounded-full" />
                        </figure>
                        <div className="div">
                            <h2 className="ms-3 text-yellow-700">john wilson</h2>
                            <h5 className="ms-3 text-gray-400">CEO</h5>
                        </div>

                    </div>
                    <div className="w-1/2 flex mt-5 md:mt-0">
                        <figure>
                            <img src={man3} alt="man" className="h-12 w-12 rounded-full" />
                        </figure>
                        <div className="div">
                            <h2 className="ms-3 text-yellow-700">Ethan Harris</h2>
                            <h5 className="ms-3 text-gray-400">Business Manager</h5>
                        </div>

                    </div>
                    <div className="w-1/2 flex mt-5 md:mt-0">
                        <figure>
                            <img src={girl1} alt="man" className="h-12 w-12 rounded-full" />
                        </figure>
                        <div className="div">
                            <h2 className="ms-3 text-yellow-700">lily baker</h2>
                            <h5 className="ms-3 text-gray-400">product Manager</h5>
                        </div>

                    </div>


                </div>

            </section>

            {/* follow Us */}
            <section>
                <h1 className="text-3xl text-center text-yellow-600 font-serif mb-4 pb-7 mt-7 pt-7">Follow Us @medfit</h1>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-y-2">
                    <figure>
                        <img src={surface} alt="surface" className="mx-auto " />
                    </figure>
                    <figure className="relative">
                        <img
                            src={capsuleherbal}
                            alt="capsuleherbal"
                            className="mx-auto opacity-20"
                        />
                        <figcaption className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                            <FontAwesomeIcon icon={faPills} className="text-lg" />
                            <h4 className="text-xl">@medifit</h4>
                        </figcaption>
                    </figure>
                    <figure>
                        <img src={pillbox} alt="pillbox" className="mx-auto rounded-full" />
                    </figure>
                    <figure className="relative">
                        <img src={pillspremium} alt="pillspremium" className="mx-auto rounded-t-full" />
                    <figcaption className="absolute bottom-1/3 left-1/2 -translate-x-1/2 -translate-y-1/4 text-center">
                                <h2 className="text-lg text-yellow-700 font-bold">Medifit</h2>
                    </figcaption>
                    </figure>



                </div>




            </section>



        </>
    )
}