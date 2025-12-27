import {  ArrowRight, ChevronDown, Play, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"
import SyntaxHighlighter from "react-syntax-highlighter"
import { Examples, floatingcards } from "../data/dataexamples.js"
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs"

export default function Hero() {
    const [position, setposition] = useState({x:0, y:0})
    const [active, setactive] = useState("App.jsx")

    useEffect(() => {
        function handlemove(e){
            setposition({x: e.clientX, y: e.clientY})
        }
        window.addEventListener("mousemove", handlemove)
        return () => window.removeEventListener("mousemove", handlemove)
    }, [])

    const current = floatingcards[active]
    return (
        <section className="relative min-h-screen justify-center flex items-center pt-16 sm:pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div className="absolute inset-0 opacity-30" style={{background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(46, 187, 42, 0.8), transparent 40%)`}}/>
            <div className="absolute top-20 left-4 sm:left-10 w-48 sm:w-72 h-48 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute bottom-20 right-4 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>

             <div className="max-w-7xl relative w-full text-center mx-auto">
                <div className="max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 text-center lg:text-left gap-6 sm:gap-8 lg:gap-12 items-center relative">
                    <div>
                        <div className="inline-flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-full animate-in slide-in-from-bottom border border-blue-500/20 mb-4 sm:mb-6 bg-blue-500/10 duration-700">
                            <Sparkles className="w-4 h-4 text-blue-400"/>
                            <span className="text-xs sm:text-sm text-blue-300">Introducing Webflow AI</span>
                        </div>
                        <h1 className="text-5xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 xl:tex-6xl sm:mb-6 animate-in slide-in-from-bottom duration-700 delay-100 leading-tight">
                            <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent block mb-1 sm:mb-2">Code better</span>
                            <span className="bg-gradient-to-b from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent block mb-1 sm:mb-2">Build better</span>
                            <span>With WebFlow AI</span>
                        </h1>
                        <p className="text-md sm:text-base lg:text-lg text-gray-400 max-w-2xl mx-auto sm:mb-8 mb-6 lg:mx-0 slide-in-from-bottom duration-700 delay-200 leading-relaxed">
                            Accelerate your development work flow with intelligent code completion, automated testing and smart debugging. Ship production-ready code 10x faster  
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 items-center justify-center lg:justify-start sm:gap-4 mb-7 sm:mb-12 animate-in slide-in-from-bottom duration-700 delay-300">
                            <button className="group w-full sm:w-auto font-semibold bg-gradient-to-b from-blue-600 to-blue-400 px-5 sm:px-8 py-4 rounded-lg text-sm sm:text-base transition-all duration-300 hover:scale-102 flex items-center justify-center space-x-2">
                                <span>Start coding free</span>
                                <ArrowRight className="w-4 h-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform duration-300"/>
                            </button>
                              <button className="group w-full sm:w-auto font-semibold bg-white/5 backdrop-blur-sm border border-white/10 px-5 sm:px-8 py-4 rounded-lg text-sm sm:text-base transition-all duration-300 hover:bg-white/10 flex items-center justify-center space-x-2">
                                <div className="p-2 rounded-full bg-white/10 group-hover:bg-white/10 duration-300 transition-colors"><Play className="w-4 h-4 sm:h-5 sm:w-5 fill-white" /></div>
                                <span>Watch demo</span>
                            </button>
                        </div>

                    </div>
              <div className="relative order-2 w-full">
                <div className="relative bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-2xl border border-white/10">
                    <div className="bg-gradient-to-br from-gray-900/20 t0-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden h-[280px] sm:h-[350px] lg:h-[450px] border-white/5">
                        <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 bg-white/5 backdrop-blur-sm border-b border-white/10">

                        <div className="flex items-center space-x-1 sm:space-x-2">
                        <div className="flex items-center space-x-1 sm:space-x-2">
                            <div className="rounded-full w-2 h-2 sm:w-3 sm:h-3 bg-red-500"></div>
                             <div className="rounded-full w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500"></div>
                              <div className="rounded-full w-2 h-2 sm:w-3 sm:h-3 bg-green-500"></div>
                        </div>
                        <span className="text-xs sm:test-sm text-gray-300">WebFlow AI</span>
                        </div>
                        <ChevronDown className="w-3 h-3 sm:h-4 sm:w-4 text-gray-400" />
                        </div>
                        <div className="p-3 sm:p-4 relative h-full">
                            <div className="flex space-x-1 sm:space-x-2 mb-3 sm:mb-4 overflow-x-auto ">
                                <button className={`px-3 py-4 rounded-t-lg backdrop-blur text-xs sm:text-sm border ${active === "App.jsx" ? "bg-blue-500/30 text-white border-blue-400/20" : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"} transition-all duration-200 whitespace-nowrap`} onClick={() => setactive("App.jsx")}>App.jsx</button>
                                <button className={`px-3 py-4 rounded-t-lg backdrop-blur text-xs sm:text-sm border ${active === "Hero.jsx" ? "bg-blue-500/30 text-white border-blue-400/20" : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"} transition-all duration-200 whitespace-nowrap`} onClick={() => setactive("Hero.jsx")}>Hero.jsx</button>
                                <button className={`px-3 py-4 rounded-t-lg backdrop-blur text-xs sm:text-sm border ${active === "Navbar.jsx" ? "bg-blue-500/30 text-white border-blue-400/20" : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"} transition-all duration-200 whitespace-nowrap`} onClick={() => setactive("Navbar.jsx")}>Navbar.jsx</button>
                            </div>
                            <div className="relative overflow-hidden flex-grow">
                                <SyntaxHighlighter language="javascript" style={nightOwl} customStyle={{margin: 0, borderRadius:"8px", fontSize: "11px", lineHeight: "1.4", height: "100%", border: "1px solid #3c3c3c", wordWrap:"break-word", whiteSpace:"pre-wrap", textAlign:"left"}}>
                                    {Examples[active]}
                                </SyntaxHighlighter>
                            </div>
                        </div>
                    </div>
                    <div className={`hidden lg:block absolute bottom-4 right-4 transform translate-x-8 translate-y-8 w-72 ${current.bgcolor} p-4 rounded-lg backdrop-blur border border-white/20 shadow-2xl`}>
                        <div className="flex items-center space-x-2 mb-2">
                            <div className={`flex items-center justify-center w-6 h-6 text-sm font-bold ${current.iconcolor}`}>{current.icon}</div>
                            <span className={`text-sm font-medium ${current.textcolor}`}>{current.title}</span>
                        </div>
                        <div className={`text-sm text-left ${current.textcolor}`}>{current.content}</div>
                    </div>
                </div>
              </div>
                   </div>
            </div>
        </section>
    )
}