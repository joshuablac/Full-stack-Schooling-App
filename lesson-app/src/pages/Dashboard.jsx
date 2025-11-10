import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileUpIcon } from 'lucide-react';
import { useContext } from 'react';
import { AppContext } from '../Context.jsx';
import { Navigate, useNavigate } from 'react-router';
import axios from 'axios';
import { LogOut } from 'lucide-react';
import Timetable from './Timetable.jsx';
import Upload from '../components/Upload.jsx';
import { useEffect } from 'react';
const Dashboard = () => {
  const navigate = useNavigate();
  const {
    ss1Table,
    ss2table,
    ss3table,
    setClasses,
    classes,
    setSubjects,
    subjects,
  } = useContext(AppContext);
  const { seenTable, active } = useContext(AppContext);
  const [file, setFile] = useState('');
  const { userData, isLoggedIn, baseUrl } = useContext(AppContext);
  console.log(userData);
  const handleForm = (form) => {
    setFile(form);
  };

  const subject = ['Mathematics', 'English', 'Physics'];
  console.log(file.name);
  const handleLogOut = async () => {
    try {
      const { data } = await axios.post(
        `${baseUrl}/api/lesson/logout`,
        {},
        { withCredentials: true }
      ); // the data variable will contain the response from the server
      if (data.success) {
        alert(data.message);
      }
    } catch (error) {
      alert(error.message);
    }
  };
  const handleLogout = async () => {
    try {
      const res = await fetch("/api/lesson/logout", {
        method: "POST", // or GET depending on your backend
        credentials: "include", // if using cookies/session
      });

      const data = await res.json();

      if (data.success) {
        // clear local storage if you store tokens
        localStorage.removeItem("token");

        // redirect to login
        navigate("/login");
      } else {
        alert(data.message || "Logout failed");
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  }
  let i = 0;
  const [term, setTerm] = useState(0);
  const [week, setWeek] = useState(0);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get(`${baseUrl}/apis/lesson/search`, {
          params: { week, term },
          withCredentials: true,
        });

        if (data.success) {
          setFile(data.data);
          alert('fetched successfully');
        } else {
          if (i == 0) {
            console.log('first trial empty');
            i++;
            console.log(i);
          } else {
            alert(data.message);
          }
        }
      } catch (error) {
        console.error('not successful with' + error);
      }
    };
    fetchData();
  }, [week, term]);
  const user = [
    { classes: 'S1', table: ss1Table },
    { classes: 'S2', table: ss2table },
    { classes: 'S3', table: ss3table },
  ];
  console.log(week, term);
  const [showUpload, setShowUpload] = useState(false);
  return (
    <>
      <div className='min-h-screen bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 p-5 pr-10   min-w-screen w-full relative'>
        <div className='w-full h-full rounded-2xl shadow-2xl p-4 flex gap-10 mx-auto bg-white/90 backdrop-blur-sm border border-white/20 justify-center '>
          <div className='bg-gradient-to-b from-purple-700 to-indigo-700 text-white rounded-xl p-6 shadow-lg flex flex-col justify-start gap-[18%] min-w-[16%] max-w-[20%] h-[140]'>
            <div className='flex flex-col gap-7'>
             
              <div className='justify-start flex items-start w-full gap-5 mb-5'>
                <div className='relative'>
                  <div className='w-24 h-24 rounded-full object-cover border-2 border-white bg-blue-100 flex items-center justify-center relative'>
                    {userData ? (
                      <img
                        src={userData && userData.imaged_url}
                        alt='IMG '
                        className='relative w-full h-full object-center object-cover rounded-full'
                      />
                    ) : (
                      <div className='text-7xl'>👩‍🏫</div>
                    )}
                  </div>
                  <div className='w-3 h-3 bg-green-400 absolute top-18 left-20 rounded-full ring-2 ring-white'></div>
                </div>

                <div className=''>
                  <h1 className='text-xl uppercase tracking-wide text-white/80'>
                    TEACHER
                  </h1>
                  <p className='font-semibold text-lg mt-1 capitalize'>
                    {userData && userData.name}
                  </p>{' '}
                  <p className='text-sm text-white/80 truncate max-w-[160px] pr-4'>
                    {userData && userData.email}
                  </p>
                </div>
              </div>
              <div>
              {isLoggedIn && (
                <div className='flex gap-4 flex-col md:flex-row mx-auto'>
                  <motion.div whileHover={{ scale: 1.05 }} className='mb-5'>
                    <button
                      onClick={() => setShowUpload(!showUpload)}
                      className=' bg-gradient-to-l from-indigo-600 via-purple-600 to-pink-500 text-white font-semibold py-3 cursor-pointer text-md w-30 flex justify-center rounded-lg shadow-md transition-transform duration-300 hover:scale-105'
                    >
                     <FileUpIcon /> Upload 
                    </button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} className='mb-5'>
                    <button
                      onClick={() => {
                        localStorage.removeItem('token');
                        handleLogOut();
                        navigate('/');
                      }}
                      className='w-full bg-gradient-to-l from-indigo-600 via-purple-600 to-pink-500 text-white font-semibold py-3 px-6 cursor-pointer rounded-lg shadow-md transition-transform duration-300 hover:scale-105'
                    >
                      Logout
                    </button>
                  </motion.div>
                  
                </div>
              )}
            </div>
              <div className=''>
                <p className='text-1xs uppercase tracking-wide text-white/80'>
                  SUBJECTS:
                </p>
                <div className='flex flex-col space-y-4 pt-4'>
                 {userData ? userData.subjects.map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setSubjects(c);
                      }}
                      className={`w-full text-left py-5 cursor-pointer px-6 rounded-lg transition-all duration-300 border-b-2 capitalize border-pink-500 shadow-lg font-medium ${
                        subjects === c
                          ? 'font-semibold shadow-md bg-gradient-to-b from-indigo-500 via-purple-600 to-pink-500 text-white'
                          : 'bg-white/40 hover:bg-white/20'
                      }`}
                    >
                      {c}
                    </button>
                  )) : 'No subject available'
                      } 
                </div>
              </div>{' '}
              <div className='space-y-4'>
                <div className='text-1xs uppercase tracking-wide text-white/80'>
                  CLASSES
                </div>
                {user.map((c) => (
                  <button
                    key={c.classes}
                    onClick={() => setClasses(c.classes)}
                    className={`w-full text-left py-3 cursor-pointer px-3 rounded-lg transition-all duration-300 ${
                      classes === c.classes
                        ? 'bg-white text-purple-700 font-semibold shadow-md'
                        : 'bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    {c.classes}-Timetable
                  </button>
                ))}
              </div>
            </div>
            
          </div>
          <div className='flex flex-col gap-10 h-[98%] w-[60%]'>
            <div className='flex flex-col md:flex-row items-start md:items-center justify-between gap-4'>
              <div>
                <h1 className='text-2xl md:text-4xl font-extrabold text-gray-900'>
                  Dashboard — {classes}
                </h1>
                <p className='text-sm text-gray-600 mt-1 capitalize'>
                  {term} • {week}
                </p>
              </div>

              <div className='flex items-center gap-3 w-full md:w-auto'>
                <div className='flex-1 md:flex-none'>
                  <div className='flex bg-white rounded-full p-2 shadow-sm'>
                    <input
                      className='flex-1 px-3 py-2 text-sm rounded-full border-0 focus:outline-none focus:px-17 forced-color-adjust-auto transition-all duration-200 ease-in'
                      placeholder='Search notes...'
                    />
                    <button className='px-3 py-2 rounded-full bg-purple-600 text-white text-sm cursor-pointer '>
                      Search
                    </button>
                  </div>
                </div>
                {isLoggedIn && (
                  <button
                    onClick={() => setShowUpload(true)}
                    className='px-4 py-2 bg-white rounded-full shadow hover:scale-105 transition text-sm cursor-pointer'
                  >
                    Upload
                  </button>
                )}
              </div>
            </div>
             <div className=' relative w-[100%]'>
      <div  className=' p-6 flex flex-col gap-3 h-screen bg-white rounded-xl shadow-5xl  overflow-y-auto w-full justify-between items-start pt-10'>
        <div className='sticky top-0 z-20 relative bg-white'>
          <div className=''>
            {Object.entries(seenTable()).map(
              ([day, period]) =>
                day === 'Monday' && (
                  <div
                    key={day.indexOf}
                    className='grid px-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-10 gap-80 cursor-pointer w-full'
                  >
                    {period.map((periods, index) => (
                      <p
                        key={index}
                        className='font-black text-gray-700 text-[20px]  h-17 pl-1 w-50 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg shadow-lg flex justify-center items-center '
                      >
                        {periods.time}
                      </p>
                    ))}
                  </div>
                )
            )}
          </div>
        </div>
        <div className='flex flex-col'>
                  {Object.entries(seenTable()).map(([day, periods]) => (
                    // outer wrapper for each day with a vertical marker on the left
                    <div key={day} className='mb-8 relative'>
                      {/* vertical marker bar — spans header and all cards */}
                      <div
                        aria-hidden='true'
                        className='absolute left-0 top-2 bottom-0 w-1 rounded-r-lg
                               bg-gradient-to-b from-indigo-500 via-purple-600 to-pink-500'
                      ></div>
        
                      {/* content shifted right so marker doesn't overlap */}
                      <div className='pl-5'>
                        {/* header */}
                        <div className='mb-4 flex items-center gap-3'>
                          {/* small colored dot (optional) */}
                          <span className='w-3 h-3 rounded-full bg-indigo-500 block' />
                          <h2 className='text-2xl font-bold text-gray-800 bg-amber-200 p-2 rounded'>
                            {day}
                          </h2>
                        </div>
        
                        {/* card grid */}
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-10 gap-79 cursor-pointer w-full from-indigo-500 via-purple-600 to-pink-500'>
                          {periods.map((period, index) => (
                            <div
                              data-day={day}
                              data-time={period.time}
                              key={index}
                              className={`
                                          : ' text-black '
                                      } rounded-lg shadow-lg   ${
                                        period.groups
                                          ? ' p-4 bg-gradient-to-r w-75 h-auto   flex flex-col justify-center shadow-xl ring-white/20'
                                          : 'p-4 bg-gradient-to-r w-70 h-40 flex flex-col justify-center shadow-xl ring-white/20'
                                      }  ${
                                active.day === day && active.time === period.time
                                  ? 'bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 shadow-md ring-1 ring-white/20'
                                  : 'p-4 bg-gradient-to-r w-70 h-40 flex flex-col justify-center shadow-xl ring-white/20'
                              }`}
                            >
                              <motion.div
                                whileHover={{ scale: 1.02 }}
                                className={` transition-transform duration-200  ${
                                  period.subject === 'BREAK'
                                    ? 'py-15 text-center items-center text-[30px] bg-green-50 text-green-700 flex justify-center'
                                    : 'bg-gradient-to-br from-indigo-50 to-purple-50'
                                } flex flex-col justify-between ${
                                  period.groups
                                    ? 'h-auto'
                                    : ' rounded-lg p-3  shadow-sm h-[95%]'
                                } `}
                              >
                                {' '}
                                <div className='flex flex-col leading-1.2 justify-between'>
                                  <p className={`text-xl font-semibold w-90 `}>
                                    <strong> {period.subject}</strong>
                                  </p>
                                  <h1 className='text-[18px] font-medium text-indigo-900 '>
                                    {period.topic && period.topic}
                                  </h1>
                                </div>
                                <h1 className='text-gray-800 font-bold text-[16px] text-end pr-4'>
                                  {period.teacher}
                                </h1>
                              </motion.div>
                              <div className=' flex flex-col gap-1'>
                                {period.groups?.map((group, index) => (
                                  <div className='shadow-xl border pl-1 border-indigo-50 gap-5 bg-gradient-to-br h-30 from-indigo-50 to-purple-50'>
                                    <div className='' key={index}>
                                      <div className='text-2xl font-semibold'>
                                        {group.department}
                                      </div>
                                      <div className='text-xl font-semibold'>
                                        {group.subject}
                                      </div>
                                    </div>
        
                                    <div className='text-[18px] font-medium text-indigo-900'>
                                      {group.topic}
                                    </div>
                                    <div className='text-gray-800 font-bold text-[18px] text-right pr-1'>
                                      {group.teacher}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
          </div>
          </div>
          </div>

          <div className='bg-white text-gray-600 rounded-xl p-6 shadow-lg flex flex-col justify-start gap-10 min-w-[18%] max-w-[20%]'>
            <div className='flex gap-5'>
               <div className='text-xl font-bold text-gray-800 '>Resources</div>
               <div>
                
                <div className='cursor-pointer text-center group flex flex-col items-center' onClick={handleLogout} >
          <button className='w-full flex items-center pt-2 cursor-pointer rounded-lg hover:bg-slate-50 text-rose-600'>
            <LogOut size={16} />
          </button>
          <motion.div
          initial={{ scale: 0 , opacity:0}}
                                animate={{ scale: 1 }}

                                whileHover={{ scale: 1.02, opacity:1 }}
                                className={` transition-transform duration-200 text-[15px] text-gray-500'`} >
                                 Logout
                                </motion.div>
        </div>
              </div>
            </div>
           
            <div className='text-[18px] text-gray-500'>
              Uploaded files for {file.classes} <br />({file.week || 'week'})
            </div>
            {file ? (
              <div className='w-40 bg-white shadow-lg rounded-xl  rounded-tl-4xl p-4 border border-gray-200 flex flex-col items-center'>
                {/* File icon + name */}
                <div className='flex items-center space-x-3'>
                  <div className='w-12 h-12 flex items-center justify-center rounded-lg bg-blue-100 text-blue-600 text-2xl font-bold'>
                    DOC
                  </div>
                  <p className='text-gray-800 font-medium truncate max-w-[120px]'>
                    {file.name}
                  </p>
                </div>

                <a
                  href={`http://localhost:5000/${file.file}`}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='mt-4 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white py-2 px-4 rounded-lg font-semibold text-center shadow-md transition-transform duration-300 hover:scale-105'
                >
                  View Document
                </a>
              </div>
            ) : (
              <p className='text-gray-500 italic'>
                No result uploaded, upload to see your file here.
              </p>
            )}

            <div className='space-y-2'>
              <div>
                <p>Week</p>
                <input
                  type='number'
                  className='border-none border-black py-5 w-[80%] px-5 shadow-md  rounded-md focus:outline-none focus:ring-2 focus:ring-black/50 my-3'
                  onChange={(e) => {
                    const values = e.target.value;
                    setWeek('week' + values);
                  }}
                  min={0}
                  max={12}
                />
              </div>
              <div>
                <p>Term</p>
                <select
                  name='term'
                  value={term}
                  onChange={(e) => setTerm(e.target.value)}
                  className='py-3 mt-2 px-2 w-full border border-black/20 rounded-sm'
                >
                  <option value='' unselectable=''>
                    Select a term
                  </option>
                  <option value='1st term'>1st Term</option>
                  <option value='2nd term'>2nd Term</option>
                  <option value='3rd term'>3rd Term</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`w-full h-0 absolute top-0 left-0 ${
          showUpload ? 'h-full' : 'h-0'
        } transition-all ease-in duration-400 `}
      >
        {showUpload && (
          <Upload onClose={() => setShowUpload(false)} sendForm={handleForm} />
        )}
      </div>
    </>
  );
};

export default Dashboard;
