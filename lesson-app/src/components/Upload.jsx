import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

const Upload = ({ onClose, sendForm}) => {
  const baseUrl = import.meta.env.VITE_URL;
  const uploadRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | uploading | success | error
  const [uploadProgress, setUploadProgress] = useState(0);
const [form, setForm] = useState({
  name: "",
  term: "",
  week: "",
  classes: "",
  file: null,
});
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (uploadRef.current && !uploadRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setForm({ ...form, file: e.target.files[0] });
    }
  };
  const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};


  const fileUpload = async () => {
    if (!form.file) {
      alert("Choose a file first");
      return;
    }
    setStatus("uploading");
    setUploadProgress(0);

    const formData = new FormData();
    formData.append("file", form.file);          // server should expect field named 'file'
    formData.append("name", form.name);
    formData.append("term", form.term);
    formData.append("classes", form.classes);
    formData.append("week", form.week);

    console.log(form.name)

    try {
      const { data } = await axios.post(`${baseUrl}/apis/lesson/store`, formData, {
        withCredentials: true,
        onUploadProgress: (progressEvent) => {
          const progress = progressEvent.total
            ? Math.round((progressEvent.loaded * 100) / progressEvent.total)
            : 0;
          setUploadProgress(progress);
          sendForm(form)
        },
      });

      if (data && data.success) {
        setStatus("success");
        setUploadProgress(100);
        alert(data.message || "Upload successful");
        onClose();
      } else {
        setStatus("error");
        alert(data.message || "Upload failed");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setUploadProgress(0);
      alert(err.response?.data?.message || err.message || "Upload failed");
    }
  };

  return (
    <div className="w-full h-[111%] flex justify-center items-center relative overflow-hidden bg-black/40 z-50">
      <div
        className={`w-160 h-140 bg-white shadow-lg rounded-md z-30 flex flex-col p-5 gap-3 ${status==='uploading' && 'h-150'}`}
        ref={uploadRef}
      >
        <div className="text-2xl font-bold">Upload Lesson Note</div>

        <div className="flex flex-col">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder="put the desired name of the file here...."
            className="w-full focus:outline-1 py-2 pl-5 rounded-sm border border-black/20 mt-2"
            value={form.name}
            name="name"
            onChange={handleChange}
          />
        </div>

        <div>
          <h3>Week</h3>
          <select
            name="week"
            value={form.week}
            onChange={handleChange}
            className="py-3 mt-2 px-2 w-full border border-black/20 rounded-sm"
          >
            <option value="">Select a week</option>
            <option value="week1">Week 1</option>
            <option value="week2">Week 2</option>
            <option value="week3">Week 3</option>
            <option value="week4">Week 4</option>
            <option value="week5">Week 5</option>
            <option value="week6">Week 6</option>
            <option value="week7">Week 7</option>
            <option value="week8">Week 8</option>
            <option value="week9">Week 9</option>
            <option value="week10">Week 10</option>
            <option value="week11">Week 11</option>
            <option value="week12">Week 12</option>
          </select>
        </div>

        <div>
          <h3>Term</h3>
          <select
            name="term"
            value={form.term}
            onChange={handleChange}
            className="py-3 mt-2 px-2 w-full border border-black/20 rounded-sm"
          >
            <option value="" unselectable="">Select a term</option>
            <option value="1st term">1st Term</option>
            <option value="2nd term">2nd Term</option>
            <option value="3rd term">3rd Term</option>
          </select>
        </div>

        <div>
          <h3>Class</h3>
          <select
            name="classes"
            value={form.classes}
            onChange={handleChange}
            className="py-3 mt-2 px-2 w-full border border-black/20 rounded-sm"
          >
            <option value="">Select a class</option>
            <option value="ss1">SS1</option>
            <option value="ss2">SS2</option>
            <option value="ss3">SS3</option>
          </select>
        </div>

        <div>
          <p className="font-bold">File</p>
          <input type="file" onChange={handleFileChange} />
        </div>

        {status === "uploading" && (
          <div className="w-full">
            <div className="text-sm mb-1">Uploading: {uploadProgress}%</div>
            <div className="w-full h-2 bg-gray-200 rounded">
              <div
                style={{ width: `${uploadProgress}%` }}
                className="h-2 rounded bg-blue-600"
              />
            </div>
          </div>
        )}

        <div className="place-content-end place-items-end flex gap-4 mb-10">
          <button
            onClick={onClose}
            className="px-8 py-3 border-1 border-black/20 rounded-md cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={fileUpload}
            disabled={!form.file || status === "uploading"}
            className="px-8 py-3 text-white bg-blue-700 rounded-md cursor-pointer disabled:opacity-60"
          >
            {status === "uploading" ? "Uploading..." : "Upload"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Upload;
