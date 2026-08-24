import { useAuth } from './context/AuthContext'
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Loading from './components/Loading';
import Signup from './components/Signup';


function App() {
  const Login = lazy(() => import("./components/Login"));
  const Public = lazy(() => import("./Layouts/PublicLayout"))
  const Home= lazy(()=> import("./public/Home"))
  const About= lazy(()=> import("./public/About"))
  const Cards= lazy(()=> import("./public/Cards"))
  return (
    <div>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path='/' element={<Public/>}>
              <Route path='/' element={<Home/>}/>
              <Route path='/about' element={<About/>}/>
              <Route path='/explore' element={<Cards/>}/>
          </Route>
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Signup/>}/>
        </Routes>
      </Suspense>
    </div>
  )
}

export default App