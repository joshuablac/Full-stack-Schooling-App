import React, { useState } from 'react';
import { useContext } from 'react';
import { Dot } from 'lucide-react';
import { AppContext } from '../Context';
import navProfile from '../assets/nav-profile.svg';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Bell, Pencil, Plus, Loader2,X } from 'lucide-react';

const AssignTeacher = () => {
  const [query, setQuery] = useState('');
  const ALL_SUBJECTS = [
    'Mathematics',
    'English',
    'Biology',
    'Chemistry',
    'Physics',
    'Geography',
    'History',
    'Economics',
    'Computer Science',
    'Art',
  ];
const [subjects, setSubjects] = useState([

])
  const [open, setOpen] = useState(false);
  const { notifications } = useContext(AppContext);
  const [showActiveOnly, setShowActiveOnly] = useState(false);
  const [userId ,setUserId] = useState('')
  //fetch teachers from the database
  //filter teachers based on the search query and active status
  const allTeachers = async () => {
    const response = await fetch(
      'http://localhost:5000/apis/lesson/allteachers',
      {
        method: 'GET',
        credentials: 'include', // ✅ tells browser to include cookies
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
    if (!response.ok) {
      throw new Error('Failed to fetch teachers');
    }

    return response.json(); // ✅ return parsed JSON
  };
  console.log(userId)
  const assignSubjectAPI = async () => {
  const res = await fetch(`http://localhost:5000/apis/lesson/teacher/${userId}`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({subjects}), // subject in body, id in params
  });
  if (res.success){
    setOpen(false);
    setSubjects([]);
  } else{
    const text = await res.message;
    alert(text)

  }
  return res.json(); // expecting returned JSON contains updated teacher with `subjectassigned`
};

  const { data, isLoading, isError } = useQuery({
    queryKey: ['teachers'],
    queryFn: allTeachers,
    refetchOnWindowFocus: false,
  });
  console.log(data);
  let cleanAvatar;
  //dummy
  data && data.teachers.map((teacher)=>{
  cleanAvatar =teacher.avatar && teacher.avatar.replace("uploads\\", "").replace("uploads/", "");
  })
 

  let gender = 'Male';
  let address = '';
  if (gender == 'Male') {
    address = 'Mr';
  } else if (gender == 'Female') {
    address = 'Mrs';
  } else {
    address = 'Dear';
  }
  return (
    <div className='flex justify-between gap-5  w-full h-full'>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className='fixed inset-0 z-50 flex items-center justify-center '
        >
          <div
            className='absolute inset-0 bg-black/40 justify-center flex items-center'
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ y: -20, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 20, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className='relative z-10 w-[90%] max-w-md bg-white rounded-lg shadow-lg p-6'
          >
            <div></div>
            <div>
              <div className='md:col-span-2 p-3'>
                <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Subjects Assigned</h2>
              <button
                onClick={() => {
                  setOpen(false);
                }}
                className="text-sm text-slate-500 cursor-pointer"
              >
              <X/>
              </button>
            </div>

                <div className='grid grid-cols-2 sm:grid-cols-3 gap-3'>
                  {ALL_SUBJECTS.map((subject) => {
                    const isAssigned =subjects.includes(subject);
                    const limitReached = subjects.length >= 3 && !isAssigned
                    return (
                      <div
                        key={subject}
                        onClick={()=> {console.log(subjects), setSubjects((prev)=>{if (prev.length >= 3) return prev;  return prev.includes(subject) ?  prev : [...prev,subject]})}}
                        className={`rounded-lg p-3 flex flex-col justify-between h-24 border  ${isAssigned ? 'bg-slate-100 text-slate-700 cursor-pointer border-slate-200' : limitReached ? 'bg-rose-50 text-rose-400 cursor-not-allowed' : 'bg-white hover:shadow-md'} active:bg-indigo-400 active:text-white`}
                      >
                        <div className='flex justify-between items-start'>
                          <div className='text-sm font-semibold' id={`${subject}`}>{subject}</div>
                          <div className='text-xs text-slate-400'>
                            {/* optional category */}
                          </div>
                        </div>

                        <div className='mt-3 text-xs'>
                    {isAssigned ? (
                      <span className='text-indigo-700 font-semibold'>
                        Assigned
                      </span>
                    ) : limitReached ? (
                      <span className='text-rose-400'>Limit reached</span>
                    ) : (
                      <span className='text-slate-400'>Tap to assign</span>
                    )}
                  </div>
                      </div>
                    );
                  })}
                </div>
                <button onClick={assignSubjectAPI} className='text-center hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300  bg-blue-600 flex justify-center items-center w-15 text-white py-1 rounded-xl font-medium cursor-pointer float-right '>
                      <Plus size={16} />
                      Add
                    </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
      {isLoading && <LoaderOverlay />}
      <main className=' bg-white shadow-sm w-[67%] rounded-xl'>
        <section className='p-6 flex flex-col overflow-auto w-[100%]'>
          <div className='bg-white rounded-2xl p-6 shadow-sm border border-slate-200/50 w-[100%]'>
            <h3 className='text-lg font-semibold mb-3'>Overview</h3>
            <p className='text-sm text-slate-600'>
              High level stats, recent assignments and actions appear here for
              quick context.
            </p>

            <div className='mt-6 grid grid-cols-3 w-200'>
              <div className='rounded-lg w-60 py-12 bg-gradient-to-br pl-6 from-indigo-50 to-purple-50'>
                <div className='text-3xs uppercase font-semibold text-slate-500'>
                  Teachers
                </div>
                <div className='text-3xl font-bold'>128</div>
              </div>
              <div className='rounded-lg py-12 p-4 w-60 bg-gradient-to-br pl-6 from-emerald-50 to-emerald-100'>
                <div className='text-3xs uppercase font-semibold text-slate-500'>
                  Subjects
                </div>
                <div className='text-3xl font-bold'>42</div>
              </div>
              <div className='rounded-lg p-4 py-12 w-60 pl-6 bg-gradient-to-br from-yellow-50 to-amber-100'>
                <div className='text-3xs uppercase font-semibold text-slate-500'>
                  Classes
                </div>
                <div className='text-3xl font-bold'>18</div>
              </div>
            </div>
          </div>
          <div className='mt-6 bg-white rounded-2xl p-6 shadow-sm border border-slate-200/50 w-[100%]'>
            <div className='flex justify-start items-center gap-3'>
              <div className='text-2xl font-bold'>Recent Activity</div>
              <Bell size={24} className='pt-2 h-9' />
            </div>

            <div className='mt-4 max-h-60 overflow-y-auto space-y-3'>
              {notifications.slice(0, 15).map((n) => (
                <div
                  key={n.id}
                  className='flex items-center justify-between text-md font-medium border-b border-gray-200 py-2'
                >
                  <div className='flex items-center gap-2'>
                    <div
                      className={`w-3 h-3 rounded-full ${
                        n.done ? 'bg-emerald-400' : 'bg-rose-400'
                      }`}
                    ></div>
                    <div className='truncate max-w-[200px]'>{n.title}</div>
                  </div>
                  <div className='text-xs text-slate-400'>{n.time}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <aside className='w-0 bg-white rounded-2xl p-4 mr-10 shadow-md -mt-38 flex-1 '>
        <div className='flex items-center justify-between mb-4'>
          <h3 className='text-2xl font-semibold'>Teachers</h3>
        </div>

        <div className='flex gap-2 mb-3 flex-wrap'>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Search teachers'
            className='flex-1 border rounded-lg px-3 py-2 text-sm'
          />
          <label className='flex items-center gap-2 text-sm'>
            <input
              type='checkbox'
              checked={showActiveOnly}
              onChange={() => setShowActiveOnly((s) => !s)}
            />
            Active
          </label>
        </div>
        <div className='h-180 pt-10 overflow-y-auto space-y-4'>
          <div className='flex gap-2 py-1 px-1 flex-col  bg-white/95 shadow-lg border border-slate-200  rounded-lg active:border-2 active:border-black cursor-pointer'>
            <div className='flex gap-5 px-3 cursor-pointer'>
              <div className='relative'>
                <div className='w-15 h-15 rounded-full bg-blue-100 flex items-center justify-center relative'>
                  <img
                    src={navProfile}
                    alt='IMG '
                    className='relative w-full h-full'
                  />
                </div>

                <div className='w-3 h-3 bg-green-400 absolute top-11 left-11 rounded-full ring-2 ring-white'></div>
              </div>
              <div>
                <div className='text-base md:text-lg font-semibold text-slate-800 truncate'>
                  <div>{address} ADEBUSOLA</div>
                </div>
                <div className='w-full rounded-lg flex justify-center items-center '>
                  <ul className='list-none flex justify-center items-center max-w-60 gap-3 rounded-lg'>
                    <li className='text-sm text-slate-500 font-medium'>
                      Mathematics <span className='text-black text-xl'>.</span>
                    </li>
                    <li className='text-sm text-slate-500 font-medium'>
                      English <span className='text-black text-xl'>.</span>{' '}
                    </li>
                    <li className='text-sm text-slate-500 font-medium'>
                      Biology <span className='text-black text-xl'></span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div
              className='pb-3 flex justify-end items-end pr-5'
              onClick={() => setOpen(true)}
            >
              <button className='text-center hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300  bg-blue-600 flex justify-center items-center w-15 text-white py-1 rounded-xl font-medium cursor-pointer float-right '>
                <Plus size={16} />
                Add
              </button>
            </div>
          </div>
          {data &&
            data.teachers.map((teacher) => (
              <>
                <div className='flex gap-2 py-1 px-1 flex-col  bg-white/95 shadow-lg border border-slate-200  rounded-lg active:border-2 active:border-black cursor-pointer'>
                  <div
                    key={teacher._id}
                    className='flex gap-5 px-3 cursor-pointer'
                  >
                    <div className='relative'>
                      <div className='w-19 h-19 rounded-full bg-blue-100 flex items-center justify-center relative'>
                        {teacher.avatar ? (
                          <img
                            src={`http://localhost:5000/uploads/${cleanAvatar}`}
                            alt='IMG '
                            className='relative object-center object-cover rounded-full w-16 h-16'
                          />
                        ) : (
                          <div className='w-15 h-15 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-lg'>
                            {teacher.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                      </div>
                      <div className='w-3 h-3 bg-green-400 absolute top-15 left-14 rounded-full ring-2 ring-white'></div>
                    </div>
                    <div>
                      <div className='text-base md:text-lg font-semibold text-slate-800 truncate'>
                        <div>
                          {' '}
                          {address} {teacher.name.toUpperCase()}
                        </div>
                      </div>
                      <div className='w-full rounded-lg flex justify-center items-center '>
                        <ul className=' capitalize flex justify-center items-center max-w-60 gap-3 rounded-lg'>
                          {teacher.subjects &&
                            teacher.subjects
                              .map((subject, index) => (
                                <li
                                  key={index}
                                  className='text-md text-slate-500 font-medium flex justify-center items-center'
                                >
                                  {subject}{' '}<Dot size={16} className='text-black' />
                                </li>
                              ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div
                    className='pb-3 flex justify-end items-end pr-5'
                    onClick={() => {setOpen(true), setUserId(teacher._id)}}
                  >
                    <button className='text-center hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300  bg-blue-600 flex justify-center items-center w-15 text-white py-1 rounded-xl font-medium cursor-pointer float-right '>
                      <Plus size={16} />
                      Add
                    </button>
                  </div>
                </div>
              </>
            ))}
        </div>
      </aside>
    </div>
  );
};

export default AssignTeacher;
const LoaderOverlay = () => {
  // return (
  //   <div className="absolute inset-0 flex items-center justify-center bg-white/70 z-50">
  //     <div className="relative w-16 h-16">
  //       <div className="absolute inset-0 rounded-full border-4 border-t-transparent border-blue-500 animate-spin"></div>
  //       <div className="absolute inset-0 rounded-full border-4 border-t-transparent border-purple-500 animate-spin [animation-delay:-0.5s]"></div>
  //     </div>
  //   </div>
  // );
};
