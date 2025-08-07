import { FaArrowLeft, FaArrowRight, FaRedo, FaLock, FaStar, FaEllipsisV } from 'react-icons/fa';

export default function AddressBar() {
  return (
    <div className="flex items-center justify-between px-4 py-2 bg-gray-100 border-b border-gray-300">
      <div className="flex items-center gap-2 text-gray-600 text-sm">
        <FaArrowLeft />
        <FaArrowRight />
        <FaRedo />
        <FaLock />
      </div>

      <input
        type="text"
        className="w-1/2 px-4 py-1 rounded-full border border-gray-400 text-sm focus:outline-none"
        placeholder="https://example.com"
      />

      <div className="flex items-center gap-2 text-gray-600 text-sm">
        <FaStar />
        <FaEllipsisV />
      </div>
    </div>
  );
}
