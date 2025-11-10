import React, { useState, useContext } from 'react';
import books from '../assets/books.png';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AppContext } from '../Context.jsx';

const Login = () => {
  const [state, setState] = useState('Login');
  const [name, setName] = useState('');
  const [gender, setgender] = useState('');
  const [member, setMember] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState('');
  const [otp, setOtp] = useState('');
  const [maritalStatus, setMaritalStatus] = useState('single');
  const [qualification, setQualification] = useState('');
  const [subjects, setSubjects] = useState('');
  const [yearsExp, setYearsExp] = useState('');
  const [bio, setBio] = useState('');
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const navigate = useNavigate();
  const baseUrl = import.meta.env.VITE_URL;
  const { getData, setIsLoggedIn, getAuthState } = useContext(AppContext);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0] || null;
    setAvatarFile(file);
    setAvatarPreview(file ? URL.createObjectURL(file) : null);
  };

  const handleSubmit = async () => {
    if (member === 'admin'){
      try{
        if (state === 'Sign up') {
          const form = new FormData();
          form.append('name', name);
          form.append('email', email);
          form.append('password', password);
          form.append('otp', otp);
          form.append('age', age);
          form.append('maritalStatus', maritalStatus);
          form.append('gender', gender);
          if (avatarFile) form.append('avatar', avatarFile);
          const { data } = await axios.post(
            `${baseUrl}/api/lesson/register-admin`,
            form,
            {
              headers: { 'Content-Type': 'multipart/form-data' },
              withCredentials: true,
            }
          );
          if (data.success) {
            alert(data.message);
            setIsLoggedIn(true);
            getData();
            navigate('/admin');
          } else {
            alert(data.message || 'Signup failed');
          }
      }
      else {
        const { data } = await axios.post(
          `${baseUrl}/api/lesson/login-admin`,
          { email, password },
          { withCredentials: true }
        );
        if (data.success) {
          alert(data.message || 'Login successful');
          getAuthState();
          setIsLoggedIn(true);
          navigate('/admin');
        } else {
          alert(data.message || 'Login failed');
        }

    }
  }
      catch (error) {
        alert(error.response?.data?.message || error.message || 'Request failed');
      }
  }
    else{
    try {
      if (state === 'Sign up') {
        const form = new FormData();
        form.append('name', name);
        form.append('email', email);
        form.append('password', password);
        form.append('otp', otp);
        form.append('age', age);
        form.append('maritalStatus', maritalStatus);
        form.append('gender', gender);
        form.append('qualification', qualification);
        form.append('subjects', subjects);
        form.append('yearsExp', yearsExp);
        form.append('bio', bio);
        if (avatarFile) form.append('avatar', avatarFile);
        const { data } = await axios.post(
          `${baseUrl}/api/lesson/register`,
          form,
          {
            headers: { 'Content-Type': 'multipart/form-data' },
            withCredentials: true,
          }
        );
        if (data.success) {
          alert(data.message);
          setIsLoggedIn(true);
          getData();
          navigate('/home');
        } else {
          alert(data.message || 'Signup failed');
        }
      } else {
        const { data } = await axios.post(
          `${baseUrl}/api/lesson/login`,
          { email, password },
          { withCredentials: true }
        );
        if (data.success) {
          alert(data.message || 'Login successful');
          getAuthState();
          setIsLoggedIn(true);
          navigate('/home');
        } else {
          alert(data.message || 'Login failed');
        }
      }
    } catch (error) {
      alert(error.response?.data?.message || error.message || 'Request failed');
    }
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 pb-10'>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className={`bg-white shadow-2xl rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 w-full   ${
          state === 'Sign up' ? 'max-w-xl h-full mt-10' : 'max-w-5xl h-140'
        } `}
      >
        <AnimatePresence mode='wait'>
          {state !== 'Sign up' && (
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className={`transition ease-in duration-200 bg-gradient-to-b from-purple-600 to-indigo-600 p-10 items-center flex flex-col  justify-center text-center text-white`}
            >
              <div className='flex items-center mb-4 transform transition-transform ease-in-out duration-500  md:translate-x-0 md:static'>
                <span className=''>
                  <img className=' w-20' src={books} alt='schoolbooks' />
                </span>
                <h1 className='text-[min(10vw,38px)] font-bold ml-2'>
                  Lesson Notes
                </h1>
              </div>
              <p className='text-lg text-center'>
                Access and upload your school lesson notes anytime, anywhere
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div
          className={`flex flex-col px-10 w-full pt-4 justify-center relative items-center ${
            state === 'Sign up' ? 'md:col-span-2' : ''
          }`}
        >
          <h1 className='text-3xl font-bold text-gray-800 mb-6'>{state}</h1>
          <form
            action=''
            className='w-full mt-6'
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            {state === 'Sign up' && (
              <div>
                <div className='grid grid-cols-1 gap-3 mb-4'>
                  <div>
              <h5 className='block text-gray-700'>Name</h5>
              <input
                type='text'
                placeholder='Full name'
                className='mt-1 block w-full rounded-md border px-3 py-2'
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <br />
            </div>
                  <div className='grid grid-cols-2 gap-3'>
                    <div>
                      <label className='block text-sm font-medium text-gray-700'>
                        Age
                      </label>
                      <input
                        type='number'
                        name='age'
                        min='18'
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className='mt-1 block w-full rounded-md border px-3 py-2'
                      />
                    </div>
                    <div>
                      <label className='block text-sm font-medium text-gray-700'>
                        Marital status
                      </label>
                      <select
                        name='maritalStatus'
                        value={maritalStatus}
                        onChange={(e) => setMaritalStatus(e.target.value)}
                        className='mt-1 block w-full rounded-md border px-3 py-2'
                      >
                        <option value='single'>Single</option>
                        <option value='married'>Married</option>
                        <option value='prefer_not'>Prefer not to say</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className='block text-sm font-medium text-gray-700'>
                      Qualification
                    </label>
                    <input
                      name='qualification'
                      value={qualification}
                      onChange={(e) => setQualification(e.target.value)}
                      placeholder='B.Sc / M.Ed / PGDE etc'
                      className='mt-1 block w-full rounded-md border px-3 py-2'
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-gray-700'>
                      Gender
                    </label>
                    <select
                      name='gender'
                      value={gender}
                      onChange={(e) => setgender(e.target.value)}
                      className='mt-1 block w-full rounded-md border px-3 py-2'
                    >
                      <option value='Male'>Male</option>
                      <option value='Female'>Female</option>
                    </select>
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-gray-700'>
                      Subjects you teach (comma separated)
                    </label>
                    <input
                      name='subjects'
                      value={subjects}
                      onChange={(e) => setSubjects(e.target.value)}
                      placeholder='Mathematics, Physics'
                      className='mt-1 block w-full rounded-md border px-3 py-2'
                    />
                  </div>

                  <div>
                    <label className='block text-sm font-medium text-gray-700'>
                      Years of experience
                    </label>
                    <input
                      type='number'
                      min='0'
                      name='yearsExp'
                      value={yearsExp}
                      onChange={(e) => setYearsExp(e.target.value)}
                      className='mt-1 block w-full rounded-md border px-3 py-2'
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label
                      style={{
                        fontSize: 13,
                        display: 'block',
                        marginBottom: 6,
                      }}
                    >
                      OTP (enter key sent by admin)
                    </label>
                    <input
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder='Enter OTP'
                      style={{
                        width: '100%',
                        padding: 10,
                        borderRadius: 8,
                        border: '1px solid #e5e7eb',
                      }}
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-gray-700'>
                      Short bio
                    </label>
                    <textarea
                      name='bio'
                      rows={3}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className='mt-1 block w-full rounded-md border px-3 py-2'
                    />
                  </div>

                  <div>
                    <label className='block text-sm font-medium text-gray-700'>
                      Profile image
                    </label>
                    <div className='mt-1 flex items-center gap-4'>
                      <label className='inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 border cursor-pointer overflow-hidden'>
                        {avatarPreview ? (
                          <img
                            src={avatarPreview}
                            alt='avatar'
                            className='w-full h-full object-cover'
                          />
                        ) : (
                          <div className='text-sm text-gray-500'>Upload</div>
                        )}
                        <input
                          type='file'
                          accept='image/*'
                          onChange={handleImageChange}
                          className='hidden'
                        />
                      </label>
                      <div className='text-sm text-gray-500'>
                        Recommended: square image, max 2MB
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div>
              <h5 className='block text-gray-700 mb-2'>Email</h5>
              <input
                type='email'
                placeholder='Email'
                className='border-1xl outline-none shadow-md text-black focus:outline-none focus:ring-2 focus:ring-purple-500  rounded-md px-4 py-3 w-full mb-3'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <br />
            </div>
            <div>
              <h5 className='block text-gray-700 mb-2'>Password</h5>
              <input
                type='password'
                placeholder='Password'
                className='border-1xl outline-none shadow-md text-black focus:outline-none focus:ring-2 focus:ring-purple-500  rounded-md px-4 py-3 w-full mb-5'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <br />
            </div>
            <div>
              <select
                onChange={(e) => setMember(e.target.value)}
                className='w-full p-2 border rounded-md block mb-2 font-semibold text-gray-700'
              >
                <option value='' disabled selected>
                  --Select Member Type--
                </option>
                <option value='teacher'>Teacher</option>
                <option value='admin'>Admin</option>
              </select>
            </div>
            <button
              type='submit'
              className='w-full py-5 rounded-3xl bg-gradient-to-r from-purple-600 to-pink-500 text-white cursor-pointer hover:translate-2xl ease-in-out duration-500 transition-transform shadow-lg hover:opacity-90 '
            >
              {state}
            </button>
          </form>

          {state === 'Sign up' ? (
            <p className='text-gray-400 text-center text-1xl mt-4 pb-5'>
              Already have an account?{' '}
              <span
                onClick={() => setState('Login')}
                className='text-blue-400  cursor-pointer underline '
              >
                Login here
              </span>{' '}
            </p>
          ) : (
            <p className='text-gray-400 text-center text-1xl mt-4'>
              Don't have an account?{' '}
              <span
                onClick={() => setState('Sign up')}
                className='text-blue-400  cursor-pointer underline '
              >
                Sign up here
              </span>{' '}
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
