import axios from 'axios';
import { useState } from 'react';
const {faker} = require('@faker-js/faker');


export function useStudent() {
  const [students, setStudents] = useState([]);
  const BASE_URL = 'http://localhost:3000';

  async function getAllStudents() {
    const students = await axios.get(`${BASE_URL}/students`);

    setStudents(students.data);
  }

  async function getAllStudentGraduationInfo() {
    const students = await axios.get(`${BASE_URL}/students/v2`);

    setStudents(students.data);
  }

  async function createStudent(student) {//from the form
    try{
     const response = await axios.post(`${BASE_URL}/students/v3`, {
      firstName:student.firstName,
      middleName:student.middleName,
      lastName:student.lastName
      //firstName:faker.person.firstName(),
      //middlename:faker.person.middleName(),
      //lastName:faker.person.lastName()
      });
        setStudents(prev => [...prev, response.data]);
      //console.log(response)
    }
    catch (error) {
    // If there's an error, handle it here
    if (error.response) {
      // Server responded with a status outside 2xx
      console.error('Server Error:', error.response.status, error.response.data);
    } else if (error.request) {
      // Request was made but no response received
      console.error('No Response:', error.request);
    } else {
      // Something else happened
      console.error('Error:', error.message);
    }
  }
}

  async function deleteStudent() {
    const response = await axios.delete(`${BASE_URL}`);

    setStudents(prev => {
      return prev.filter(student => student.id !== response.data.id);
    });
  }

  return {
    students,
    getAllStudents,
    getAllStudentGraduationInfo,
    createStudent,
    deleteStudent,
  };
}