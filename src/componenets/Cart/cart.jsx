import faceWash from '../../assets/faceWash.png'
import medicalMask from '../../assets/medicalMask.png'
import handSanitizer from '../../assets/handSanitizer.png'
import microscope from '../../assets/microscope.png'
import pulseoximeter from '../../assets/pulseoximeter.png'
import seirum from '../../assets/seirum.png'

export default function Cart() {
  const products = [
    { name: "faceWash", price: "250Eg", image: faceWash },
    { name: "seirum", price: "400Eg", image: seirum },
    { name: "medicalMask", price: "200Eg", image: medicalMask },
    { name: "microscope", price: "150Eg", image: microscope },
    { name: "handSanitizer", price: "300Eg", image: handSanitizer },
    { name: "pulseoximeter", price: "300Eg", image: pulseoximeter },
  ];

  return (
    <>
      <div className="p-5">
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-16 py-3">
                  <span className="sr-only">Image</span>
                </th>
                <th scope="col" className="px-6 py-3">Product</th>
                <th scope="col" className="px-6 py-3">Qty</th>
                <th scope="col" className="px-6 py-3">Price</th>
                <th scope="col" className="px-6 py-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product, index) => (
                <tr
                  key={index}
                  className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                >
                  <td className="p-4">
                    <img
                      src={product.image}
                      className="w-16 md:w-32 max-w-full max-h-full"
                      alt={product.name}
                    />
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                    {product.name}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <input
                        type="number"
                        id={`product_${index}`}
                        className="bg-gray-50 w-14 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block px-2.5 py-1 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        value={1}
                        readOnly
                      />
                    </div>
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                    {product.price}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => console.log(`Remove ${product.name}`)}
                      className="font-medium text-red-600 dark:text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
