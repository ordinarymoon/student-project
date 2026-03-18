
import { Route,Routes } from 'react-router-dom'
import Login from './structur/login'
import Connect from './structur/connect'

import Sform from './structur/Student-form'
import Student from './structur/student-page'

import Fform from './structur/fontionnaire-form'
import Fonctionnaire from './structur/fonctionnaire'

import Cform from './structur/chef-form'
import Chef  from './structur/chef-page'



function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/login' element={<Connect/>}/>

        <Route path='/login/student' element={<Sform/>}/>
        <Route path='/student/student-page' element={<Student/>}/>

        <Route path='/login/fonctionnaire' element={<Fform/>}/>
        <Route path='/fonctionnaire-page' element={<Fonctionnaire/>}/>
        
        <Route path='/login/chef'  element={<Cform/>}/>
        <Route path='/chef-page'   element={<Chef/>}/>
        
      </Routes>
    </>
  )
}

export default App
