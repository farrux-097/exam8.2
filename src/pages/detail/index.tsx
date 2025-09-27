import { FaRegBookmark } from "react-icons/fa";
import femaleImage from "../../assets/male.png";

const Detail = () => {
  return (
    <div className="container mx-auto py-6">
      <div className="p-6 bg-white rounded-2xl flex gap-6 relative">
        <div>
          <img src={femaleImage} alt="" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold">John Doe</h2>
          <p className="text-gray-500 my-2">Frontend developer</p>
          <p>New York. USA</p>
        </div>
        <button className="absolute top-6 right-6 cursor-pointer">
          <FaRegBookmark />
        </button>
      </div>
    </div>
  );
};

export default Detail;
