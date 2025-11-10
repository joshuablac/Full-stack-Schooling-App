import { createContext, useState } from 'react';
import axios from 'axios';
import { useEffect } from 'react';

// 1. Create the context
const AppContext = createContext();
// 2. Create and export the Provider
export const AppProvider = ({ children }) => {
   const [classes, setClasses] = useState('S1');
   const [subjects, setSubjects] = useState('Mathematics')
  const [timeTable, setTimetable] =useState({
    Monday: [
      {
        time: '8:00am - 8:45am',
        subject: 'Mathematics',
        topic: 'Algebra basics',
        class: 'SS1',
        teacher: 'Mrs. Ada',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'English',
        topic: 'Sentence Structure',
        class: 'SS1',
        teacher: 'Mr. John',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'Biology',
        topic: 'Cell Structure',
        class: 'SS1',
        teacher: 'Mrs. Bello',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Geography',
        topic: 'Maps & Coordinates',
        class: 'SS1',
        teacher: 'Mr. Femi',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        subject: 'Civic Education',
        topic: 'Rights & Duties',
        class: 'SS1',
        teacher: 'Mrs. Ade',
      },
      {
        time: '12:45pm - 1:30pm',
        subject: 'Computer Science',
        topic: 'Intro to Scratch',
        class: 'SS1',
        teacher: 'Mrs. Eze',
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'Physical Education',
        topic: 'Fitness Basics',
        class: 'SS1',
        teacher: 'Coach Ade',
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'Art',
        topic: 'Drawing Techniques',
        class: 'SS1',
        teacher: 'Ms. Aisha',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Life Skills',
        topic: 'Time Management',
        class: 'SS1',
        teacher: 'Mr. Okeke',
      },
    ],
    Tuesday: [
      {
        time: '8:00am - 8:45am',
        subject: 'English',
        topic: 'Comprehension',
        class: 'SS1',
        teacher: 'Mr. John',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'Mathematics',
        topic: 'Fractions',
        class: 'SS1',
        teacher: 'Mrs. Ada',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'History',
        topic: 'Early Civilizations',
        class: 'SS1',
        teacher: 'Mrs. Kemi',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Music',
        topic: 'Rhythm & Beat',
        class: 'SS1',
        teacher: 'Mr. Musa',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Integrated Science',
            topic: 'Photosynthesis',
            teacher: 'Mrs. Bello',
          },
          {
            department: 'Arts',
            subject: 'Art (General)',
            topic: 'Colour Theory',
            teacher: 'Ms. Aisha',
          },
          {
            department: 'Commercial',
            subject: 'Business Studies',
            topic: 'Basic Trade',
            teacher: 'Mr. Peters',
          },
        ],
      },
      {
        time: '12:45pm - 1:30pm',
        subject: 'Libraries/Study',
        topic: 'Research Skills',
        class: 'SS1',
        teacher: 'Mrs. Ogwu',
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'Computer Science',
        topic: 'Basic Typing',
        class: 'SS1',
        teacher: 'Mrs. Eze',
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'Drama',
        topic: 'Acting Basics',
        class: 'SS1',
        teacher: 'Mrs. Act',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Agricultural Science',
        topic: 'Soil Types',
        class: 'SS1',
        teacher: 'Mr. Dan',
      },
    ],
    Wednesday: [
      {
        time: '8:00am - 8:45am',
        subject: 'Mathematics',
        topic: 'Percentages',
        class: 'SS1',
        teacher: 'Mrs. Ada',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'Geography',
        topic: 'Weather',
        class: 'SS1',
        teacher: 'Mr. Femi',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'English',
        topic: 'Vocabulary',
        class: 'SS1',
        teacher: 'Mr. John',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Science Lab',
        topic: 'Simple Experiments',
        class: 'SS1',
        teacher: 'Mrs. Bello',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        subject: 'History',
        topic: 'Medieval Ages',
        class: 'SS1',
        teacher: 'Mrs. Kemi',
      },
      {
        time: '12:45pm - 1:30pm',
        subject: 'Physical Education',
        topic: 'Team Sports',
        class: 'SS1',
        teacher: 'Coach Ade',
      },
      {
        time: '1:30pm - 2:15pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Biology',
            topic: 'Plant Cells',
            teacher: 'Mrs. Bello',
          },
          {
            department: 'Arts',
            subject: 'Music',
            topic: 'Singing Techniques',
            teacher: 'Mr. Musa',
          },
          {
            department: 'Commercial',
            subject: 'Commerce',
            topic: 'Entrepreneurship Intro',
            teacher: 'Mr. Peters',
          },
        ],
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'English Literature',
        topic: 'Short Stories',
        class: 'SS1',
        teacher: 'Ms. Mariam',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'ICT',
        topic: 'Internet Safety',
        class: 'SS1',
        teacher: 'Mrs. Eze',
      },
    ],
    Thursday: [
      {
        time: '8:00am - 8:45am',
        subject: 'Mathematics',
        topic: 'Ratio & Proportion',
        class: 'SS1',
        teacher: 'Mrs. Ada',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'English',
        topic: 'Spelling & Usage',
        class: 'SS1',
        teacher: 'Mr. John',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'Geography',
        topic: 'Maps',
        class: 'SS1',
        teacher: 'Mr. Femi',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Civic Education',
        topic: 'Leadership',
        class: 'SS1',
        teacher: 'Mrs. Ade',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        subject: 'Art',
        topic: 'Painting Basics',
        class: 'SS1',
        teacher: 'Ms. Aisha',
      },
      {
        time: '12:45pm - 1:30pm',
        subject: 'Biology',
        topic: 'Nutrition',
        class: 'SS1',
        teacher: 'Mrs. Bello',
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'Mathematics',
        topic: 'Word Problems',
        class: 'SS1',
        teacher: 'Mrs. Ada',
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'English',
        topic: 'Essay Practice',
        class: 'SS1',
        teacher: 'Mr. John',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Home Economics',
        topic: 'Nutrition Basics',
        class: 'SS1',
        teacher: 'Mrs. Nneka',
      },
    ],
    Friday: [
      {
        time: '8:00am - 8:45am',
        subject: 'History',
        topic: 'Local History',
        class: 'SS1',
        teacher: 'Mrs. Kemi',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'English',
        topic: 'Oral Skills',
        class: 'SS1',
        teacher: 'Mr. John',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'Mathematics',
        topic: 'Data Handling',
        class: 'SS1',
        teacher: 'Mrs. Ada',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Computer Science',
        topic: 'Basic Coding',
        class: 'SS1',
        teacher: 'Mrs. Eze',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Integrated Science',
            topic: 'Ecosystems',
            teacher: 'Mrs. Bello',
          },
          {
            department: 'Arts',
            subject: 'Drama',
            topic: 'Role Play',
            teacher: 'Mrs. Act',
          },
          {
            department: 'Commercial',
            subject: 'Business Studies',
            topic: 'Small Business',
            teacher: 'Mr. Peters',
          },
        ],
      },
      {
        time: '12:45pm - 1:30pm',
        subject: 'Geography',
        topic: 'Resources',
        class: 'SS1',
        teacher: 'Mr. Femi',
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'Music',
        topic: 'Instrument Practice',
        class: 'SS1',
        teacher: 'Mr. Musa',
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'Physical Education',
        topic: 'Aerobics',
        class: 'SS1',
        teacher: 'Coach Ade',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Clubs/Assembly',
        topic: 'Club Activities',
        class: 'SS1',
        teacher: 'Various',
      },
    ],
  })
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const baseUrl = import.meta.env.VITE_URL;
  const [ss1Table, setSs1Table] = useState({
    Monday: [
      {
        time: '8:00am - 8:45am',
        subject: 'Mathematics',
        topic: 'Algebra basics',
        class: 'SS1',
        teacher: 'Mrs. Ada',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'English',
        topic: 'Sentence Structure',
        class: 'SS1',
        teacher: 'Mr. John',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'Biology',
        topic: 'Cell Structure',
        class: 'SS1',
        teacher: 'Mrs. Bello',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Geography',
        topic: 'Maps & Coordinates',
        class: 'SS1',
        teacher: 'Mr. Femi',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        subject: 'Civic Education',
        topic: 'Rights & Duties',
        class: 'SS1',
        teacher: 'Mrs. Ade',
      },
      {
        time: '12:45pm - 1:30pm',
        subject: 'Computer Science',
        topic: 'Intro to Scratch',
        class: 'SS1',
        teacher: 'Mrs. Eze',
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'Physical Education',
        topic: 'Fitness Basics',
        class: 'SS1',
        teacher: 'Coach Ade',
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'Art',
        topic: 'Drawing Techniques',
        class: 'SS1',
        teacher: 'Ms. Aisha',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Life Skills',
        topic: 'Time Management',
        class: 'SS1',
        teacher: 'Mr. Okeke',
      },
    ],
    Tuesday: [
      {
        time: '8:00am - 8:45am',
        subject: 'English',
        topic: 'Comprehension',
        class: 'SS1',
        teacher: 'Mr. John',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'Mathematics',
        topic: 'Fractions',
        class: 'SS1',
        teacher: 'Mrs. Ada',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'History',
        topic: 'Early Civilizations',
        class: 'SS1',
        teacher: 'Mrs. Kemi',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Music',
        topic: 'Rhythm & Beat',
        class: 'SS1',
        teacher: 'Mr. Musa',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Integrated Science',
            topic: 'Photosynthesis',
            teacher: 'Mrs. Bello',
          },
          {
            department: 'Arts',
            subject: 'Art (General)',
            topic: 'Colour Theory',
            teacher: 'Ms. Aisha',
          },
          {
            department: 'Commercial',
            subject: 'Business Studies',
            topic: 'Basic Trade',
            teacher: 'Mr. Peters',
          },
        ],
      },
      {
        time: '12:45pm - 1:30pm',
        subject: 'Libraries/Study',
        topic: 'Research Skills',
        class: 'SS1',
        teacher: 'Mrs. Ogwu',
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'Computer Science',
        topic: 'Basic Typing',
        class: 'SS1',
        teacher: 'Mrs. Eze',
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'Drama',
        topic: 'Acting Basics',
        class: 'SS1',
        teacher: 'Mrs. Act',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Agricultural Science',
        topic: 'Soil Types',
        class: 'SS1',
        teacher: 'Mr. Dan',
      },
    ],
    Wednesday: [
      {
        time: '8:00am - 8:45am',
        subject: 'Mathematics',
        topic: 'Percentages',
        class: 'SS1',
        teacher: 'Mrs. Ada',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'Geography',
        topic: 'Weather',
        class: 'SS1',
        teacher: 'Mr. Femi',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'English',
        topic: 'Vocabulary',
        class: 'SS1',
        teacher: 'Mr. John',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Science Lab',
        topic: 'Simple Experiments',
        class: 'SS1',
        teacher: 'Mrs. Bello',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        subject: 'History',
        topic: 'Medieval Ages',
        class: 'SS1',
        teacher: 'Mrs. Kemi',
      },
      {
        time: '12:45pm - 1:30pm',
        subject: 'Physical Education',
        topic: 'Team Sports',
        class: 'SS1',
        teacher: 'Coach Ade',
      },
      {
        time: '1:30pm - 2:15pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Biology',
            topic: 'Plant Cells',
            teacher: 'Mrs. Bello',
          },
          {
            department: 'Arts',
            subject: 'Music',
            topic: 'Singing Techniques',
            teacher: 'Mr. Musa',
          },
          {
            department: 'Commercial',
            subject: 'Commerce',
            topic: 'Entrepreneurship Intro',
            teacher: 'Mr. Peters',
          },
        ],
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'English Literature',
        topic: 'Short Stories',
        class: 'SS1',
        teacher: 'Ms. Mariam',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'ICT',
        topic: 'Internet Safety',
        class: 'SS1',
        teacher: 'Mrs. Eze',
      },
    ],
    Thursday: [
      {
        time: '8:00am - 8:45am',
        subject: 'Mathematics',
        topic: 'Ratio & Proportion',
        class: 'SS1',
        teacher: 'Mrs. Ada',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'English',
        topic: 'Spelling & Usage',
        class: 'SS1',
        teacher: 'Mr. John',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'Geography',
        topic: 'Maps',
        class: 'SS1',
        teacher: 'Mr. Femi',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Civic Education',
        topic: 'Leadership',
        class: 'SS1',
        teacher: 'Mrs. Ade',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        subject: 'Art',
        topic: 'Painting Basics',
        class: 'SS1',
        teacher: 'Ms. Aisha',
      },
      {
        time: '12:45pm - 1:30pm',
        subject: 'Biology',
        topic: 'Nutrition',
        class: 'SS1',
        teacher: 'Mrs. Bello',
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'Mathematics',
        topic: 'Word Problems',
        class: 'SS1',
        teacher: 'Mrs. Ada',
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'English',
        topic: 'Essay Practice',
        class: 'SS1',
        teacher: 'Mr. John',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Home Economics',
        topic: 'Nutrition Basics',
        class: 'SS1',
        teacher: 'Mrs. Nneka',
      },
    ],
    Friday: [
      {
        time: '8:00am - 8:45am',
        subject: 'History',
        topic: 'Local History',
        class: 'SS1',
        teacher: 'Mrs. Kemi',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'English',
        topic: 'Oral Skills',
        class: 'SS1',
        teacher: 'Mr. John',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'Mathematics',
        topic: 'Data Handling',
        class: 'SS1',
        teacher: 'Mrs. Ada',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Computer Science',
        topic: 'Basic Coding',
        class: 'SS1',
        teacher: 'Mrs. Eze',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Integrated Science',
            topic: 'Ecosystems',
            teacher: 'Mrs. Bello',
          },
          {
            department: 'Arts',
            subject: 'Drama',
            topic: 'Role Play',
            teacher: 'Mrs. Act',
          },
          {
            department: 'Commercial',
            subject: 'Business Studies',
            topic: 'Small Business',
            teacher: 'Mr. Peters',
          },
        ],
      },
      {
        time: '12:45pm - 1:30pm',
        subject: 'Geography',
        topic: 'Resources',
        class: 'SS1',
        teacher: 'Mr. Femi',
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'Music',
        topic: 'Instrument Practice',
        class: 'SS1',
        teacher: 'Mr. Musa',
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'Physical Education',
        topic: 'Aerobics',
        class: 'SS1',
        teacher: 'Coach Ade',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Clubs/Assembly',
        topic: 'Club Activities',
        class: 'SS1',
        teacher: 'Various',
      },
    ],
  });
  const [ss2table, setSs2table] = useState({
    Monday: [
      {
        time: '8:00am - 8:45am',
        subject: 'English',
        topic: 'Comprehension',
        class: 'SS2',
        teacher: 'Ms. Rahman',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'Mathematics',
        topic: 'Algebra II',
        class: 'SS2',
        teacher: 'Mr. Kalu',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'Physics',
        topic: 'Kinematics',
        class: 'SS2',
        teacher: 'Mr. Tunde',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Chemistry',
        topic: 'Stoichiometry',
        class: 'SS2',
        teacher: 'Dr. Nwosu',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        subject: 'Biology',
        topic: 'Cell Division',
        class: 'SS2',
        teacher: 'Mrs. Bello',
      },
      {
        time: '12:45pm - 1:30pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Further Physics',
            topic: 'Waves',
            teacher: 'Mr. Tunde',
          },
          {
            department: 'Arts',
            subject: 'Fine Arts',
            topic: 'Sculpture',
            teacher: 'Ms. Rose',
          },
          {
            department: 'Commercial',
            subject: 'Accounting',
            topic: 'Principles',
            teacher: 'Mr. Okon',
          },
        ],
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'Geography',
        topic: 'Population',
        class: 'SS2',
        teacher: 'Mr. Femi',
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'Computer Science',
        topic: 'Data Structures',
        class: 'SS2',
        teacher: 'Mrs. Eze',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Physical Education',
        topic: 'Games',
        class: 'SS2',
        teacher: 'Coach Tayo',
      },
    ],
    Tuesday: [
      {
        time: '8:00am - 8:45am',
        subject: 'Mathematics',
        topic: 'Trigonometry',
        class: 'SS2',
        teacher: 'Mr. Kalu',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'English',
        topic: 'Writing Skills',
        class: 'SS2',
        teacher: 'Ms. Rahman',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'Biology',
        topic: 'Human Systems',
        class: 'SS2',
        teacher: 'Mrs. Bello',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'History',
        topic: 'Colonial Era',
        class: 'SS2',
        teacher: 'Mrs. Kemi',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        subject: 'Chemistry',
        topic: 'Organic Basics',
        class: 'SS2',
        teacher: 'Dr. Nwosu',
      },
      {
        time: '12:45pm - 1:30pm',
        subject: 'Economics',
        topic: 'Supply & Demand',
        class: 'SS2',
        teacher: 'Mr. Chike',
      },
      {
        time: '1:30pm - 2:15pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Physics Lab',
            topic: 'Practical',
            teacher: 'Mr. Tunde',
          },
          {
            department: 'Arts',
            subject: 'Music',
            topic: 'Theory',
            teacher: 'Mr. Musa',
          },
          {
            department: 'Commercial',
            subject: 'Commerce',
            topic: 'Trade Basics',
            teacher: 'Mr. Peters',
          },
        ],
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'Computer Science',
        topic: 'Algorithms',
        class: 'SS2',
        teacher: 'Mrs. Eze',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Literature',
        topic: 'Plays',
        class: 'SS2',
        teacher: 'Ms. Mariam',
      },
    ],
    Wednesday: [
      {
        time: '8:00am - 8:45am',
        subject: 'English',
        topic: 'Oral Skills',
        class: 'SS2',
        teacher: 'Ms. Rahman',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'Mathematics',
        topic: 'Statistics',
        class: 'SS2',
        teacher: 'Mr. Kalu',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'Biology',
        topic: 'Ecology',
        class: 'SS2',
        teacher: 'Mrs. Bello',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Geography',
        topic: 'Maps & Scale',
        class: 'SS2',
        teacher: 'Mr. Femi',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        subject: 'Economics',
        topic: 'Macroeconomics',
        class: 'SS2',
        teacher: 'Mr. Chike',
      },
      {
        time: '12:45pm - 1:30pm',
        subject: 'Physics',
        topic: 'Electricity',
        class: 'SS2',
        teacher: 'Mr. Tunde',
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'Business Studies',
        topic: 'Entrepreneurship',
        class: 'SS2',
        teacher: 'Mr. Peters',
      },
      {
        time: '2:15pm - 3:00pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Chemistry Lab',
            topic: 'Practical',
            teacher: 'Dr. Nwosu',
          },
          {
            department: 'Arts',
            subject: 'Fine Arts',
            topic: 'Portfolio Work',
            teacher: 'Ms. Rose',
          },
          {
            department: 'Commercial',
            subject: 'Accounting',
            topic: 'Bookkeeping',
            teacher: 'Mr. Okon',
          },
        ],
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Physical Education',
        topic: 'Athletics',
        class: 'SS2',
        teacher: 'Coach Tayo',
      },
    ],
    Thursday: [
      {
        time: '8:00am - 8:45am',
        subject: 'Mathematics',
        topic: 'Vectors',
        class: 'SS2',
        teacher: 'Mr. Kalu',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'English',
        topic: 'Comprehension Practice',
        class: 'SS2',
        teacher: 'Ms. Rahman',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'History',
        topic: 'Modern World',
        class: 'SS2',
        teacher: 'Mrs. Kemi',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Computer Science',
        topic: 'Database Basics',
        class: 'SS2',
        teacher: 'Mrs. Eze',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        subject: 'Biology',
        topic: 'Microorganisms',
        class: 'SS2',
        teacher: 'Mrs. Bello',
      },
      {
        time: '12:45pm - 1:30pm',
        subject: 'Geography',
        topic: 'Climatic Zones',
        class: 'SS2',
        teacher: 'Mr. Femi',
      },
      {
        time: '1:30pm - 2:15pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Biology Lab',
            topic: 'Practical',
            teacher: 'Dr. Akin',
          },
          {
            department: 'Arts',
            subject: 'Drama',
            topic: 'Script Work',
            teacher: 'Mrs. Act',
          },
          {
            department: 'Commercial',
            subject: 'Commerce',
            topic: 'Commercial Law',
            teacher: 'Mr. Peters',
          },
        ],
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'Mathematics',
        topic: 'Problem Solving',
        class: 'SS2',
        teacher: 'Mr. Kalu',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Music',
        topic: 'Ensemble',
        class: 'SS2',
        teacher: 'Mr. Musa',
      },
    ],
    Friday: [
      {
        time: '8:00am - 8:45am',
        subject: 'Literature',
        topic: 'Poetry',
        class: 'SS2',
        teacher: 'Ms. Mariam',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'Physics',
        topic: 'Mechanics',
        class: 'SS2',
        teacher: 'Mr. Tunde',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'Chemistry',
        topic: 'Solutions',
        class: 'SS2',
        teacher: 'Dr. Nwosu',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'English',
        topic: 'Oral Presentation',
        class: 'SS2',
        teacher: 'Ms. Rahman',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        subject: 'Computer Science',
        topic: 'Web Basics',
        class: 'SS2',
        teacher: 'Mrs. Eze',
      },
      {
        time: '12:45pm - 1:30pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Physics Practical',
            topic: 'Experiments',
            teacher: 'Mr. Tunde',
          },
          {
            department: 'Arts',
            subject: 'Art (Portfolio)',
            topic: 'Painting',
            teacher: 'Ms. Rose',
          },
          {
            department: 'Commercial',
            subject: 'Accounting',
            topic: 'Costing',
            teacher: 'Mr. Okon',
          },
        ],
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'Economics',
        topic: 'National Income',
        class: 'SS2',
        teacher: 'Mr. Chike',
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'Physical Education',
        topic: 'Health & Fitness',
        class: 'SS2',
        teacher: 'Coach Tayo',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Clubs/Assembly',
        topic: 'Club Meetings',
        class: 'SS2',
        teacher: 'Various',
      },
    ],
  });

  const [ss3table, setSs3table]=useState({
    Monday: [
      {
        time: '8:00am - 8:45am',
        subject: 'Mathematics',
        topic: 'Calculus Intro',
        class: 'SS3',
        teacher: 'Dr. Adebayo',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'English',
        topic: 'Advanced Composition',
        class: 'SS3',
        teacher: 'Ms. Rahman',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'Physics',
        topic: 'Waves',
        class: 'SS3',
        teacher: 'Prof. Bello',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Chemistry',
        topic: 'Organic Basics',
        class: 'SS3',
        teacher: 'Dr. Nwosu',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Biology',
            topic: 'Genetics',
            teacher: 'Dr. Akin',
          },
          {
            department: 'Arts',
            subject: 'Literature',
            topic: 'World Literature',
            teacher: 'Ms. Mariam',
          },
          {
            department: 'Commercial',
            subject: 'Accounting',
            topic: 'Financial Statements',
            teacher: 'Mr. Okon',
          },
        ],
      },
      {
        time: '12:45pm - 1:30pm',
        subject: 'Government',
        topic: 'Political Systems',
        class: 'SS3',
        teacher: 'Mrs. Aden',
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'Computer Science',
        topic: 'Algorithms',
        class: 'SS3',
        teacher: 'Mrs. Eze',
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'Geography',
        topic: 'Population Studies',
        class: 'SS3',
        teacher: 'Mr. Femi',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Elective Workshop',
        topic: 'Project Work',
        class: 'SS3',
        teacher: 'Various',
      },
    ],
    Tuesday: [
      {
        time: '8:00am - 8:45am',
        subject: 'Government',
        topic: 'Constitution',
        class: 'SS3',
        teacher: 'Mrs. Aden',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'Mathematics',
        topic: 'Statistics',
        class: 'SS3',
        teacher: 'Dr. Adebayo',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'Chemistry',
        topic: 'Reaction Rates',
        class: 'SS3',
        teacher: 'Dr. Nwosu',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Biology',
        topic: 'Human Physiology',
        class: 'SS3',
        teacher: 'Dr. Akin',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        subject: 'Physics',
        topic: 'Electricity',
        class: 'SS3',
        teacher: 'Prof. Bello',
      },
      {
        time: '12:45pm - 1:30pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Physics Lab',
            topic: 'Experiments',
            teacher: 'Mr. Tunde',
          },
          {
            department: 'Arts',
            subject: 'Art (Portfolio)',
            topic: 'Sculpture',
            teacher: 'Ms. Rose',
          },
          {
            department: 'Commercial',
            subject: 'Business Studies',
            topic: 'Trade',
            teacher: 'Mr. Peters',
          },
        ],
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'Literature',
        topic: 'Poetry',
        class: 'SS3',
        teacher: 'Ms. Mariam',
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'Accounting',
        topic: 'Cost Accounting',
        class: 'SS3',
        teacher: 'Mr. Okon',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Clubs/Assembly',
        topic: 'Project Presentations',
        class: 'SS3',
        teacher: 'Various',
      },
    ],
    Wednesday: [
      {
        time: '8:00am - 8:45am',
        subject: 'Mathematics',
        topic: 'Differentiation',
        class: 'SS3',
        teacher: 'Dr. Adebayo',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'English',
        topic: 'Critical Analysis',
        class: 'SS3',
        teacher: 'Ms. Rahman',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'Geography',
        topic: 'Climatic Zones',
        class: 'SS3',
        teacher: 'Mr. Femi',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Computer Science',
        topic: 'Databases',
        class: 'SS3',
        teacher: 'Mrs. Eze',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        subject: 'Biology',
        topic: 'Evolution',
        class: 'SS3',
        teacher: 'Dr. Akin',
      },
      {
        time: '12:45pm - 1:30pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Chemistry Lab',
            topic: 'Practical Work',
            teacher: 'Dr. Nwosu',
          },
          {
            department: 'Arts',
            subject: 'Music',
            topic: 'Composition',
            teacher: 'Mr. Musa',
          },
          {
            department: 'Commercial',
            subject: 'Commerce',
            topic: 'Business Math',
            teacher: 'Mr. Peters',
          },
        ],
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'Physics',
        topic: 'Thermodynamics',
        class: 'SS3',
        teacher: 'Prof. Bello',
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'Economics',
        topic: 'Monetary Policy',
        class: 'SS3',
        teacher: 'Mr. Chike',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Project Time',
        topic: 'Research & Presentation',
        class: 'SS3',
        teacher: 'Various',
      },
    ],
    Thursday: [
      {
        time: '8:00am - 8:45am',
        subject: 'Mathematics',
        topic: 'Integration',
        class: 'SS3',
        teacher: 'Dr. Adebayo',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'English',
        topic: 'Research Writing',
        class: 'SS3',
        teacher: 'Ms. Rahman',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'Chemistry',
        topic: 'Solutions & Concentration',
        class: 'SS3',
        teacher: 'Dr. Nwosu',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Biology',
        topic: 'Human Systems',
        class: 'SS3',
        teacher: 'Dr. Akin',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        subject: 'Government',
        topic: 'Constitutional Law',
        class: 'SS3',
        teacher: 'Mrs. Aden',
      },
      {
        time: '12:45pm - 1:30pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Advanced Biology',
            topic: 'Genetics Lab',
            teacher: 'Dr. Akin',
          },
          {
            department: 'Arts',
            subject: 'Fine Arts',
            topic: 'Portfolio Development',
            teacher: 'Ms. Rose',
          },
          {
            department: 'Commercial',
            subject: 'Accounting',
            topic: 'Financial Reporting',
            teacher: 'Mr. Okon',
          },
        ],
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'Computer Science',
        topic: 'Algorithms Advanced',
        class: 'SS3',
        teacher: 'Mrs. Eze',
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'Mathematics',
        topic: 'Statistics Advanced',
        class: 'SS3',
        teacher: 'Dr. Adebayo',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Clubs/Assembly',
        topic: 'House Meetings',
        class: 'SS3',
        teacher: 'Various',
      },
    ],
    Friday: [
      {
        time: '8:00am - 8:45am',
        subject: 'Literature',
        topic: 'Drama Study',
        class: 'SS3',
        teacher: 'Ms. Mariam',
      },
      {
        time: '8:45am - 9:30am',
        subject: 'Physics',
        topic: 'Modern Physics',
        class: 'SS3',
        teacher: 'Prof. Bello',
      },
      {
        time: '9:30am - 10:15am',
        subject: 'Mathematics',
        topic: 'Revision',
        class: 'SS3',
        teacher: 'Dr. Adebayo',
      },
      {
        time: '10:15am - 11:00am',
        subject: 'Biology',
        topic: 'Practical Lab',
        class: 'SS3',
        teacher: 'Dr. Akin',
      },
      { time: '11:00am - 12:00pm', subject: 'BREAK' },
      {
        time: '12:00pm - 12:45pm',
        subject: 'Accounting',
        topic: 'Financial Analysis',
        class: 'SS3',
        teacher: 'Mr. Okon',
      },
      {
        time: '12:45pm - 1:30pm',
        class: 'Divided',
        groups: [
          {
            department: 'Science',
            subject: 'Physics Practical',
            topic: 'Experiments',
            teacher: 'Mr. Tunde',
          },
          {
            department: 'Arts',
            subject: 'Art (Critique)',
            topic: 'Portfolio Review',
            teacher: 'Ms. Rose',
          },
          {
            department: 'Commercial',
            subject: 'Commerce',
            topic: 'Market Research',
            teacher: 'Mr. Peters',
          },
        ],
      },
      {
        time: '1:30pm - 2:15pm',
        subject: 'English',
        topic: 'Exam Prep',
        class: 'SS3',
        teacher: 'Ms. Rahman',
      },
      {
        time: '2:15pm - 3:00pm',
        subject: 'Computer Science',
        topic: 'Project Work',
        class: 'SS3',
        teacher: 'Mrs. Eze',
      },
      {
        time: '3:00pm - 3:45pm',
        subject: 'Closing / Assembly',
        topic: 'Announcements',
        class: 'SS3',
        teacher: 'Principal',
      },
    ],
  })

  // Example: initialize in component
  // const [timetable, setTimetable] = useState(ALL_TIMETABLES.SS1);

  const getData = async () => {
    try {
      const { data } = await axios.get(`${baseUrl}/apis/lesson/get-data`, {
        withCredentials: true,
      });
      if (data.success) {
        setUserData(data.userData);
        console.log('the user is okay', userData);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error('getData failed', {
        message: error.message,
        status: error.response?.status,
        response: error.response?.data,
        request: !!error.request,
      });
      alert(
        'Error fetching user data: ' +
          (error.response?.data?.message || error.message)
      );
    }
  };
  const getAuthState = async () => {
    try {
      const { data } = await axios.get(`${baseUrl}/api/lesson/is-auth`, {
        withCredentials: true,
      });
      if (data.success) {
        setIsLoggedIn(true);
        // alert(data.message)
        console.log('the user is successfully authenticated');
        getData(); // Fetch data only after confirming authentication
      } else {
        setIsLoggedIn(false);
        setUserData(null);
      }
    } catch (error) {
      console.error('Error checking authentication state:', error);
      setIsLoggedIn(false);
      setUserData(null);
    }
  };

  useEffect(() => {
    // Check auth state when the component mounts
    getAuthState();
  }, []); // The empty dependency array ensures this runs only once

  const seenTable = () => {
  const tables = {
    S1: ss1Table,
    S2: ss2table,
    S3: ss3table,
  };

  return tables[classes] || {}; // default empty if class not found
};
  useEffect(()=>{
    console.log('class changed',classes)
   console.log(seenTable()) 
   console.log(ss1Table, 'ss1table', ss2table, ss3table)
  },[classes])
  // Example: provide state and updater function in context
  //
  const [active, setActive] = useState({
  day: '',
  time: ''
})
const [notifications, setNotifications] = useState([
    { id: 1, title: "New teacher registration", time: "2h ago", done: false },
    { id: 2, title: "Subject added: Physics", time: "1d ago", done: true },
    {
      id: 3,
      title: "Pending approval: Ms. Adebayo",
      time: "3d ago",
      done: false,
    },
  ]);
  function addNotification(newNotification) {
    setNotifications((prev) => {
      const updated = [...prev, newNotification];
      if (updated.length > 3) {
        updated.shift(); // remove the oldest (first item)
      }
      return updated;
    });
  }

  const value = {
    subjects,
    setSubjects,
    notifications,
    addNotification,
    setActive,
    active,
    classes,
    setClasses,
    baseUrl,
    isLoggedIn,
    setIsLoggedIn,
    userData,
    setUserData,
    getData,
    getAuthState,
    ss1Table,
    ss2table,
    ss3table,
    setSs1Table,
    setSs2table,
    setSs3table,
    timeTable,
    setTimetable,
    seenTable
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export { AppContext };
