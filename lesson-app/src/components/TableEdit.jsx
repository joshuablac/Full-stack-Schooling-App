import React, { useState, useRef, useContext, useEffect } from 'react';
import { AppContext } from '../Context';

const TableEdit = ({ show, setShow }) => {
  const { setSs1Table, setSs2table, setSs3table, classes, setActive,addNotification,} =
    useContext(AppContext);
  const uploadRef = useRef(null);
  const [day, setDay] = useState('');
  const [time, setTime] = useState('');
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (uploadRef.current && !uploadRef.current.contains(event.target)) {
        setShow(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [show]);

  const handleChange = (e) => {
    e.preventDefault();
    if (!day || !time) {
      alert('Select the time and the day of the week');
      return;
    }
setActive({day,time})
    const updateTable = (setTable) => {
      setTable((prev) => {
        let updated = { ...prev };
        if (!updated[day]) updated[day] = [];
        updated[day] = updated[day].map((period) =>
          period.time === time
            ? {
                ...period,
                subject: subject || period.subject,
                topic: topic || period.topic,
              }
            : period
        );
        return updated;
      });
    };

    if (classes === 'S1') updateTable(setSs1Table);
    else if (classes === 'S2') updateTable(setSs2table);
    else if (classes === 'S3') updateTable(setSs3table);

    setShow(false);
    addNotification({
      id: Date.now(),
      title: `Timetable updated: ${day} ${time}`,
      time: 'Just now',
      done: false,
    });
  };

  return (
    <div>
      <div
        className={`w-screen justify-start overflow-hidden absolute bg-black/40 z-50 transition-all ease-in duration-400  ${
          show ? ' h-[122%]' : 'h-0'
        }`}
      >
        <div className='max-w-[600px] mx-auto bg-white rounded-2xl shadow-md h-auto max-h-[620px] items-start flex justify-start my-50 '>
          <form
            onSubmit={handleChange}
            className='flex flex-col gap-2 w-screen px-4 py-4'
            ref={uploadRef}
          >
            <div className='flex flex-col gap-2'>
              <h1 className='text-2xl font-semibold text-gray-800'>
                Timetable Edit
              </h1>
              <select
                onChange={(e) => setDay(e.target.value)}
                className='w-full p-2 border rounded-md block mb-2 font-semibold text-gray-700'
              >
                <option value='' disabled selected>
                  -- Choose a Day of the week --
                </option>
                <option value='Monday'>Monday</option>
                <option value='Tuesday'>Tuesday</option>
                <option value='Wednesday'>Wednesday</option>
                <option value='Thursday'>Thursday</option>
                <option value='Friday'>Friday</option>
              </select>
            </div>

            <div>
              <select
                onChange={(e) => setTime(e.target.value)}
                className='w-full p-2 border rounded-md block mb-2 font-semibold text-gray-700'
              >
                <option value='' disabled selected>
                  -- Choose a Time --
                </option>
                <option value='8:00am - 8:45am'>8:00am - 8:45am</option>
                <option value='8:45am - 9:30pm'>8:45am - 9:30pm</option>
                <option value='9:30am - 10:15am'>9:30am - 10:15am</option>
                <option value='10:15am - 11:00am'>10:15am - 11:00am</option>
                <option value='12:00pm - 12:45pm'>12:00pm - 12:45pm</option>
                <option value='12:45pm -1:30pm'>12:45pm -1:30pm</option>
                <option value='1:30pm - 2:15pm'>1:30pm - 2:15pm</option>
                <option value='2:15pm - 3:00pm'>2:15pm - 3:00pm</option>
                <option value='3:00pm - 3:45pm'>3:00pm - 3:45pm</option>
              </select>
            </div>
            <div>
              <label className='block mb-2 font-semibold text-gray-700'>
                Select Subject
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className='w-full p-2 border rounded-md block mb-2 font-semibold text-gray-700'
              >
                <option value='' disabled>
                  -- Choose a Subject --
                </option>
                <option value='Mathematics'>Mathematics</option>
                <option value='English'>English</option>
                <option value='Biology'>Biology</option>
                <option value='Physics'>Physics</option>
                <option value='Chemistry'>Chemistry</option>
                <option value='Geography'>Geography</option>
                <option value='History'>History</option>
                <option value='Economics'>Economics</option>
                <option value='Literature'>Literature</option>
                <option value='Computer Science'>Computer Science</option>
              </select>
            </div>
            <div>
              <h2 className='block mb-2 font-semibold text-gray-700'>Topic</h2>
              <input
                type='text'
                placeholder='change Subject here'
                className='w-full p-2 border rounded-md'
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            <button className='px-8 py-3 text-white bg-blue-700 rounded-md cursor-pointer disabled:opacity-60'>
              Submit Change
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TableEdit;
