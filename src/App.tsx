import { useState } from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navigation from "./component/Navigation"
import SideBar from "./component/SideBar"

import OverView from "./views/OverView"
import OrderList from "./views/OrderList"
import MyProjects from "./views/MyProjects"
import Price from "./views/Price"
import Profile from "./views/Profile"
import Projects from "./views/Projects"
import Project from "./component/Tasks"

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <Router>
      <div className="flex">

        <div
          className={`
            fixed top-0 left-0 h-screen w-[70vw] md:w-[15vw] bg-white shadow-lg z-30
            transform transition-transform duration-300
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
            md:translate-x-0
          `}
        >
          <SideBar closeSidebar={() => setSidebarOpen(false)} />
        </div>

        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-20 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div className="flex-1 flex flex-col md:ml-[15vw]">
          <div className="fixed top-0 left-0 md:left-[15vw] right-0 h-[60px] bg-white shadow-md z-20">
            <Navigation onMenuClick={() => setSidebarOpen(true)} />
          </div>

          <main className="mt-[60px] md:mt-[3vw] md:p-[1.75vw] p-6">
            <Routes>
              <Route path="/user/overview" element={<OverView />} />
              <Route path="/user/order-list" element={<OrderList />} />
              <Route path="/user/my-projects" element={<MyProjects />} />
              <Route path="/user/price" element={<Price />} />
              <Route path="/user/profile" element={<Profile />} />
              <Route path="/user/projects" element={<Projects />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  )
}
<Project />

export default App
