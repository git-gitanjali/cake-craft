import React from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import './App.css'

function App() {


return (
     <BrowserRouter>
            <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#291D18]">
                <Header />
                <main className="flex-1">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/menu" element={<Menu />} />
                        <Route
                            path="/checkout"
                            element={
                                <div className="max-w-4xl mx-auto p-10 text-center">
                                    <h2 className="text-2xl font-bold"></h2>
                                </div>
                            }
                        />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
