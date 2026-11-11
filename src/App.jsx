import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Classes from './pages/Classes'
import Teachers from './pages/Teachers'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="khoa-hoc" element={<Courses />} />
        <Route path="lop-hoc" element={<Classes />} />
        <Route path="giao-vien" element={<Teachers />} />
      </Route>
    </Routes>
  )
}