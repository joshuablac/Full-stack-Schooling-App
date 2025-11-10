import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Settings,
  LogOut,
  PlusCircle,
  UserPlus,
  ClipboardList,
  Slack,
  CheckCircle,
  X,
  Mail,
} from 'lucide-react';
import { useContext } from 'react';
import { AppContext } from '../Context.jsx';

import { Link } from 'react-router';
const SideBar = ({ onClick, onClose }) => {
  const navigate = useNavigate();
  const { setTimetable, ss1Table, ss2table, ss3table, setClasses, classes } =
    useContext(AppContext);
  const user = [
    { classes: 'S1', table: ss1Table },
    { classes: 'S2', table: ss2table },
    { classes: 'S3', table: ss3table },
  ];

  const [showRight, setShowRight] = useState(true);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);

  const [query, setQuery] = useState('');

  const quickActions = [
    {
      id: 1,
      icon: <PlusCircle size={18} />,
      label: 'Assign Subject',
      action: () => {
        setShowAssignModal(true), onClose();
      },
      link: 'assign',
    },
    {
      id: 2,
      icon: <Slack size={18} />,
      action: () => onClick(),
      label: 'View Timetable',
      link: '',
    },
    {
      id: 3,
      icon: <Mail size={18} />,
      label: 'Send OTP',
      action: () => {
        setOpen(true), onClick();
      },
      link: '',
    },
  ];
  const sendOtp = async () => {
    setLoading(true);
    setMsg('');
    setError('');
    try {
      const response = await fetch('http://localhost:5000/apis/lesson/otp', {
        method: 'POST',
      credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (data.success) {
        setMsg('OTP sent successfully to ' + email);
        setEmail('');
      } else {
        setError(data.message || 'Failed to send OTP. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.' + err.message);
    }
    setLoading(false);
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

  return (
    <div
      className={`flex flex-col gap-[30px] min-w-[18%] h-full shadow-md bg-white transition-all duration-300 ${
        showRight ? '' : '-translate-x-full'
      }`}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className='fixed inset-0 z-50 flex items-center justify-center'
          >
            {/* overlay */}
            <div
              className='absolute inset-0 bg-black/40'
              onClick={() => setOpen(false)}
            />

            <motion.div
              initial={{ y: -20, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 20, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className='relative z-10 w-[90%] max-w-md bg-white rounded-lg shadow-lg p-6'
            >
              <h3 className='text-lg font-semibold mb-3'>Send OTP</h3>

              <label className='block text-sm mb-1'>Email</label>
              <input
                type='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder='teacher@example.com'
                className='w-full border rounded px-3 py-2 mb-3 outline-none focus:ring-2 focus:ring-indigo-400'
              />

              {msg && <div className='text-sm text-green-600 mb-2'>{msg}</div>}
              {error && (
                <div className='text-sm text-rose-600 mb-2'>{error}</div>
              )}

              <div className='flex justify-end gap-2'>
                <button
                  onClick={() => {
                    setOpen(false), setMsg(''), setError(''), setEmail('');
                  }}
                  className='px-4 py-2 rounded bg-gray-200'
                >
                  Cancel
                </button>
                <button
                  disabled={loading || !email}
                  onClick={sendOtp}
                  className='px-4 py-2 rounded bg-indigo-600 text-white disabled:opacity-60 cursor-pointer'
                >
                  {loading ? 'Sending...' : 'Send OTP'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className=''>
        <div className='px-6 py-13 border-b flex items-center justify-between relative'>
          <div>
            <h4 className='font-semibold text-lg'>Quick Actions</h4>
            <div className='text-xs text-slate-500'>
              Assign teachers & manage subjects
            </div>
          </div>
          <button
            className='p-2 rounded-md hover:bg-slate-100'
          >
            <X size={16} />
          </button>
        </div>
        <div className='p-4 absolute top-6 left-31 cursor-pointer' onClick={handleLogout}>
          <button className='w-full mt-2 flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 text-rose-600'>
            <LogOut size={16} />
          </button>
        </div>
      </div>

      <div className='space-y-4'>
        <div className='mb-20 space-y-12'>
          {quickActions.map((a) => (
            <Link
              key={a.id}
              to={`${a.link}`}
              onClick={a.action}
              className='w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 text-sm font-medium'
            >
              <div className='w-9 h-9 rounded-md bg-indigo-50 flex items-center justify-center text-indigo-600'>
                {a.icon}
              </div>
              <div className='text-left'>
                <div>{a.label}</div>
                <div className='text-xs text-slate-400'>Fast action</div>
              </div>
            </Link>
          ))}
        </div>

        {/* <div className='mt-3 p-3 bg-slate-50 rounded-lg'>
          <div className='flex items-center justify-between mb-2'>
            <div className='text-sm font-medium'>Notifications</div>
            <div className='text-xs text-slate-400'>Latest</div>
          </div>
          <ul className='space-y-2'>
            {notifications.map((n) => (
              <li
                key={n.id}
                className='flex items-center justify-between text-sm'
              >
                <div className='flex items-center gap-2'>
                  <div
                    className={`w-3 h-3 rounded-full ${
                      n.done ? 'bg-emerald-400' : 'bg-rose-400'
                    }`}
                  ></div>
                  <div className='truncate max-w-[150px]'>{n.title}</div>
                </div>
                <div className='text-xs text-slate-400'>{n.time}</div>
              </li>
            ))}
          </ul>
        </div> */}
        <div className='space-y-4 -pt-4 border-t'>
          <div className='text-1xs uppercase tracking-wide text-white/80'>
            CLASSES
          </div>

          {user.map((c) => (
            <Link to=''>
              <button
                key={c.classes}
                onClick={() => {
                  setClasses(c.classes), setTimetable(c.table); 
                  onClick();
                }}
                className={`w-full text-left py-5 cursor-pointer px-6 rounded-lg transition-all duration-300 border-b-2 border-pink-500 shadow-lg font-medium ${
                  classes === c.classes
                    ? 'font-semibold shadow-md bg-gradient-to-b from-indigo-500 via-purple-600 to-pink-500 text-white'
                    : 'bg-white/40 hover:bg-white/20'
                }`}
              >
                {c.classes}-Timetable
              </button>
            </Link>
          ))}
        </div>
      </div>
      <div className='p-4 border-t' onClick={handleLogout}>
        <button className='w-full cursor-pointer mt-2 flex font-normal items-center gap-3 p-3 rounded-lg hover:bg-slate-50 text-rose-600'>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
};

export default SideBar;
