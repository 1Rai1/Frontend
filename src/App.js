import { useStudent } from './hooks/useStudent';
import { useGraduate } from './hooks/useGraduate';
import React, {useState} from 'react';
import {faker} from '@faker-js/faker';



   function FormComponent(){
      const studentsService = useStudent();
      async function HandleSubmit(e){//event 
        e.preventDefault();

        const data = new FormData(e.target);//e =event target=the one that triggered the event in this instance the form pede ata others di pa na try
        const student ={
          firstName:data.get('firstName'),
          middleName:data.get('middleName'),
          lastName:data.get('lastName')
        };
        await studentsService.createStudent(student);
      }
      
      return (
      <div className='createStudent'>
        <form onSubmit={HandleSubmit}>{/*this da event*/}
          <div className='mt-6'>
            <label>
              First Name: 
            <input type='text' name='firstName' placeholder='First Name'   />{/** Controlled components pamore */}
            </label>
          </div>
          <div className='mt-6'>
            <label>
              Middle Name: 
            <input type='text' name='middleName' placeholder='Middle Name'   />
            </label>
          </div>
          <div className='mt-6'>
            <label>
              Last Name: 
            <input type='text' name='lastName' placeholder='Last Name'   />
            </label>
          </div>
          <button type='submit'>Submit</button>
        </form>
      </div>
      );
    }

function App() {
  const studentsService = useStudent();
  const graduatesService = useGraduate();
  const [showForm,setShowForm] = useState(false);

  const handleForm = () => {
    setShowForm(true);//open form
  }

  function zeroPad(num, length = 3) {
    return String(num).padStart(length, '0');

  }
  return (
    <div className="flex p-2 gap-2">
      <div className="flex-1 p-4 border-2 border-solid border-slate-100">
        <button
          className="py-1 px-4 rounded text-white bg-rose-500"
          onClick={studentsService.getAllStudents}>
          Load Students
        </button>

        <button
          className="ml-4 py-1 px-4 rounded text-white bg-rose-500"
          onClick={studentsService.getAllStudentGraduationInfo}>
          Load Students with Graduation
        </button>

        <button
          className="ml-4 py-1 px-4 rounded text-white bg-rose-500"
          onClick={handleForm}>
          Create Student
        </button>
        {showForm && <FormComponent />}{/**literal show form if both true? basta truthy daw */}

        <div className="mt-6">
          {studentsService.students.map(student => (
            <div className="mb-2">
              <div>
                <span className="font-bold">ID: </span>
                {student.id}
              </div>
              <div>
                <span className="font-bold">Name: </span>
                {student.lastName}, {student.firstName} {student.middleName}
              </div>
            
                {student.graduates && (
                    <div>
                <span className="font-bold">Diploma: </span>
                  {student.graduates.map(graduates => (
                    <ul>
                    {graduates.programs.map(programs => (
                      <li key={programs.name}>{programs.name} ({programs.code})</li>
                    ))}
                    </ul>
                ) )}
                 </div>
              )}
                
              <div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 p-4 border-2 border-solid border-slate-100">
        <button
          className="py-1 px-4 rounded text-white bg-rose-500"
          onClick={graduatesService.getAllGraduates}>
          Load Graduates
        </button>

        <button
          className="ml-4 py-1 px-4 rounded text-white bg-rose-500"
          onClick={graduatesService.getAllGraduatesWithStudentInfo}>
          Load Graduates with Student Info
        </button>

        <div className="mt-6">
          {graduatesService.graduates.map(graduate => (
            <div className="mb-2">
              <div>
                <span className="font-bold">id: </span>
                {graduate.id}
              </div>

              <div>
                <span className="font-bold">rog: </span>
                {zeroPad(graduate.rogNo)}
              </div>

              {/* Displays student info if student info is loaded */}
              {graduate.student && (
                <div className="ml-4">
                  <div>
                    <span className="font-bold">student id: </span>
                    {graduate.student.id}
                  </div>
                  <div>
                    <span className="font-bold">student name: </span>
                    {graduate.student.lastName}, {graduate.student.firstName} {graduate.student.middleName}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
