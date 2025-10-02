import {Routes , Route} from 'react-router'
import { ProjectLayout } from "./layout/project-layout"
import { HomePage } from "./pages/home"
import { Form  } from "./pages/form"
import { ContactPage } from "./pages/contact-us"
import {Login}  from "./pages/login"
import { BlogPage } from './pages/blog'
import { DoctorsPage } from './pages/doctors'
import { Dashboard } from './pages/dashboard'
import { AuthProvider } from './context/AuthContext'
import { Medicication } from './pages/medication'
function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<ProjectLayout/>}>
         <Route path="/" element={<Login/>}/>
            <Route path ="/medecins" element={<Medicication/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/home" element={<HomePage/>}/>
          <Route path="/contact-us" element={<ContactPage/>}/>
       <Route path='/doctors' element={<DoctorsPage/>}></Route>
          <Route path="/blog" element={<BlogPage/>}/>
          <Route path="/form" element={<Form />}/>
        </Route>
      </Routes>
    </AuthProvider>
  );
}
export default App
