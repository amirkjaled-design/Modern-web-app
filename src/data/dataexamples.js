export const Examples = {
    "App.jsx": `
    import {useState} from "react"
    import {WebFlow} from "@webflow.ai"

    function App(){
    const [code, setcode] = useState("")

    const handlecompletion = async () => {
        const suggestion = await webflow.completion(code)
        setcode(suggestion)
        }
        return (
        <div classname="app">
        <Codeeditor 
            onChange={setcode}
            onAI={handlecompletion}/>
            </div>
        )
    }
    ` ,
        "Hero.jsx": `
    import {useState, useEffect} from "react"
    import {WebFlow} from "@webflow.ai"

    function App(){
    const [istype, setistype] = useState(false)

   useEffect(() => {
    const timer = setTimeout(() => {
        setistype(true)}, 1000)
        return () => cleartimeout(timer)
    },[])
    const handlecompletion = async () => {
        const suggestion = await webflow.suggest(heroComponent)
        return suggestion()
        }
        return (
        <div classname="app">
        <Codeeditor 
            onChange={setcode}
            onAI={handlecompletion}/>
            </div>
        )
    }
    ` ,
        "Navbar.jsx": `
    import {useState} from "react"
    import {WebFlow} from "@webflow.ai"

    function App(){
    const [code, setcode] = useState("")

    const handlecompletion = async () => {
        const suggestion = await webflow.completion(code)
        setcode(suggestion)
        }
        return (
        <div classname="app">
        <Codeeditor 
            onChange={setcode}
            onAI={handlecompletion}/>
            </div>
        )
    }
    ` 
}

export const floatingcards = {
    "App.jsx": {
        bgcolor: "bg-blue-500/20",
        iconcolor: "text-blue-400",
        textcolor: "text-blue-200",
        contentcolor: "text-blue-300",
        icon: "AI",
        title: "Smart Completion",
        content: "Ai powered code suggestion in real time"
    },
        "Hero.jsx": {
        bgcolor: "bg-purple-500/20",
        iconcolor: "text-purple-400",
        textcolor: "text-purple-200",
        contentcolor: "text-purple-300",
        icon: "⚡",
        title: "Auto animation",
        content: "Dynamic typinc effects generated automaticaly"
    },
        "Navbar.jsx": {
        bgcolor: "bg-emerald-500/20",
        iconcolor: "text-emerald-400",
        textcolor: "text-emerald-200",
        contentcolor: "text-emerald-300",
        icon: "🔍",
        title: "Smart search",
        content: "Intelligent code search across your project"
    },
}