export default function AttributeBreadcrumb({ sizeFilter, colorFilter }) {
  return (
    <div className="mb-4 bg-gray-200 rounded-md">
      <ul className="flex items-center text-xl text-[#2E4053] text-left">
        <li className="cursor-pointer p-4 rounded-md hover:bg-gray-300 transition-all duration-300">
          All Dogs
        </li>

        {sizeFilter && (
          <>
            <span className="text-gray-500 text-2xl mx-2">→</span>
            <li className="cursor-pointer p-4 rounded-md bg-orange-900 text-white shadow-md">
              Size: {sizeFilter}
            </li>
          </>
        )}

        {colorFilter && (
          <>
            <span className="text-gray-500 text-2xl mx-2">→</span>
            <li className="cursor-pointer p-4 rounded-md bg-orange-900 text-white shadow-md capitalize">
              Color: {colorFilter}
            </li>
          </>
        )}
      </ul>
    </div>
  );
}