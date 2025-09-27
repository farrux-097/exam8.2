import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { api } from "../../api";

const BlogCreate = () => {
    const [full_name, setFirst] = useState("")
    const [address, setAddress] = useState("");
    const [profession,setProfession] = useState("")
    const [gender, setGender] = useState("");

        const createStudent = useMutation({
    mutationFn: (newStudent: {
      full_name: string;
      gender: string;
      address: string;
      profession: string;
    }) =>
       api
       .post("exam8", newStudent), 
    
    onSuccess: () => { setFirst("");setGender("");setAddress("");setProfession("")},

  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createStudent.mutate({
      full_name,
      gender,
      address,
      profession
    });
 { setFirst("");setGender("");setAddress("");setProfession("")}
  }
  return (
    <div className="container mx-auto">
      <h2 className="text-2xl font-semibold py-5">Create Student</h2>
      <form onSubmit={handleSubmit}  className="flex flex-col max-w-[400px] gap-4" action="">
        <input
        value={full_name}
          onChange={(e) => setFirst(e.target.value)}
          className="bg-white p-2 dark:bg-slate-800 rounded-md"
          type="text"
          placeholder="full name"
          required
        />
        <input
          onChange={(e) => setProfession(e.target.value)}
          className="bg-white p-2 dark:bg-slate-800 rounded-md"
          type="text"
          placeholder="profession"
          required
        />
        <input
          onChange={(e) => setAddress(e.target.value)}
          className="bg-white p-2 dark:bg-slate-800 rounded-md"
          type="text"
          placeholder="address"
          required
        />
        <select className="bg-white p-2 dark:bg-slate-800 rounded-md" onChange={(e) => setGender(e.target.value)}  value={gender} required >
          <option value="" hidden>
            Select gender
          </option>
          <option value="male">Male</option>
          <option value="female">female</option>
        </select>
        <button className="bg-black text-white p-2 rounded-md">Create</button>
      </form>
    </div>
  );
};

export default BlogCreate;
