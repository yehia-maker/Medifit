import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMailForward, faPhone } from "@fortawesome/free-solid-svg-icons";

export default function Footer(){
    return (
      <>
      <section>
        <div className="grid grid-cols-5 mt-5 pt-5 bg-gray-100 overflow-hidden">
          <div className=" ">
            <h2 className="ms-3 text-2xl text-yellow-900 font-semibold ">Pages</h2>
            <ul className="list-disc list-outside ms-3 ">
             <Link to={'/home'}><li className="py-1 hover:bg-yellow-800 w-fit rounded-lg px-2">home</li></Link>
             <Link to={'/shop'}><li className="py-1 hover:bg-yellow-800 w-fit rounded-lg px-2">shop</li></Link>
             <Link to={'/contactus'}><li className="py-1 hover:bg-yellow-800 w-fit rounded-lg px-2">contactus</li></Link>
             <Link to={'/aboutus'}><li className="py-1 hover:bg-yellow-800 w-fit rounded-lg px-2">AboutUs</li></Link>
            </ul>

          </div>
           <div className="col--3 ">
            <h2 className="ms-3 text-2xl text-yellow-900 font-semibold ">Utility</h2>
            <ul>
              <li className="ms-2 py-1 text-yellow-950">Style Guide</li>
              <li className="ms-2 py-1 text-yellow-950">Instructions</li>
              <li className="ms-2 py-1 text-yellow-950">Changelog</li>
              <li className="ms-2 py-1 text-yellow-950">Licenses</li>
              {/* <li>Link in bio</li>
              <li>Error 494</li>
              <li>Password protected</li> */}





            </ul>
            
          </div>
           <div className="col-span-2  w-full">
            <div className="md:flex md:flex-col md:items-center md:justify-center">
              <h2 className="text-yellow-900 text-3xl font-serif text-center pt-6 me-5 pe-3 mt-3  ">Medifit</h2>
            <p className="text-yellow-950">we provides the ultimate solution</p>
            <p className="text-yellow-950">for your inline store and all the </p>
            <p className="text-yellow-950">healthcare needs</p>
            </div>
            {/* <div className="icons flex">
              <FontAwesomeIcon icon={}/>

            </div> */}
          </div>
           <div className="col-1  w-full ">
            <h2 className="text-yellow-900 mb-5 mt-3">Address</h2>
            <p className="mb-4">1640 Parker Rd Allentown</p>
            <h2>contact</h2>
             <p> <FontAwesomeIcon icon={faMailForward} className="text-sm"/>hello@gmail.com</p>
              <p><FontAwesomeIcon icon={faPhone}/>(209)555-0104</p>  
          </div>
        </div>
      </section>
      </>
    )
  }