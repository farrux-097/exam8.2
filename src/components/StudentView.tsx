import React, { type FC } from "react";
import { FaRegBookmark } from "react-icons/fa";
import { Link } from "react-router-dom";
import maleImage from "../assets/male.png";
import femaleImage from "../assets/female.png";
import { useUsers } from "../api/hooks/useStudent";
interface Props {
  data: any;
}
const StudentView: FC<Props> = ({ data }) => {
  const { deleteStudent} = useUsers();
  return (
    <div className="grid lg:grid-cols-5 md:grid-cols-3 gap-3">
      {data?.map((item:any) => (
        <div key={item.id} className="p-4 bg-white dark:bg-slate-950 dark:border-slate-700 rounded-xl border border-gray-200">
          <div className="relative">
            <img
              className="size-40 object-cover mx-auto rounded-full"
              src={item.gender==="male"?maleImage:femaleImage}
              alt=""
            />
            <button className="absolute top-2 right-2 cursor-pointer">
              <FaRegBookmark />
            </button>
          </div>
          <div className="text-center mt-4">
            <h3 className="font-bold text-xl">{item.full_name}</h3>
            <p className="my-2 text-gray-500">{item.profession}</p>
            <Link
              to={"/detail"}
              className="text-sm text-blue-500 hover:underline"
            >
              Show more
            </Link>
            <div className="flex gap-2 mt-2">
              <button onClick={() => deleteStudent.mutate({id: item.id})} className="py-0.5 border rounded-lg text-sm flex-1 text-red-500">
                Delete
              </button>
              <button className="py-0.5 border rounded-lg text-sm flex-1 text-green-700">
                Update
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default React.memo(StudentView);