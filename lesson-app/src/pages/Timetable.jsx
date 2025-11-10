import React, { useRef, useEffect } from 'react';
import { useOutletContext } from 'react-router';
import { motion } from 'framer-motion';
import { Pencil } from 'lucide-react';
import { useContext } from 'react';
import { AppContext } from '../Context';

const Timetable = () => {
  const { seenTable, active } = useContext(AppContext);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const activeEl = container.querySelector(
      `[data-day="${active.day}"][data-time="${active.time}"]`
    );

    if (activeEl) {
      container.scrollTo({
        top: activeEl.offsetTop - container.offsetTop,
        behavior: 'smooth',
      });
    }
  }, [active]);

  const { setShow, show } = useOutletContext();
  let adaClasses;
  Object.entries(seenTable()).map(([day, period]) => {
    adaClasses = period.filter((period) => period.teacher === 'Mrs. Ada');
  });
  console.log(adaClasses);
  return (
    <div ref={containerRef} className=' relative'>
      <div  className=' p-6 flex flex-col gap-3 h-screen bg-white rounded-xl shadow-5xl  overflow-y-auto w-[79%] justify-between items-start pt-10'>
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
        <motion.div
          whileHover={{ scale: 1.05 }}
          className='mb-40t -ml-30 absolute left-340 z-30 top-4 flex'
        >
<div className="relative flex flex-col items-center group">
  <button
    onClick={() => {
      setShow(true);
      console.log(show);
    }}
    className="bg-gradient-to-l px-3 from-indigo-600 via-purple-600 to-pink-500 
               text-white font-semibold py-3 cursor-pointer text-md rounded-lg 
               shadow-md transition-transform duration-300 hover:scale-105"
  >
    <Pencil />
  </button>

  {/* Tooltip with motion.div */}
  <motion.div
  initial={{
    opacity: 0,
   y: 20,
    transition: { duration: 0.3 },
    x: -20
  }}
  whileHover={{
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, delay: 0.2 },
  }}
    className=" bg-white py-1 font-bold cursor-pointer text-black text-sm rounded-md group-hover:opacity-100 absolute bottom-10 w-25 left-7 text-center
               shadow-md "
  >
    Edit Table
  </motion.div>
</div>


        </motion.div>
      </div>
    </div>
  );
};

export default Timetable;
