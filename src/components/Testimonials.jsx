const testimonials = [
    {
        name: "Evelyn chen",
        role: "Senior web-dev",
        image: "evelyn.jpg",
        content: "This AI-powered development platform has revolutionaized hoe we write code. The intelligent suggestion save us hours every day."
    },
       {
        name: "Emily watson",
        role: "CTO",
        image: "emily.jpg",
        content: "The automated testing and debugging features are game changers. We ship code faster and with more confidence than ever before."
    },
       {
        name: "Vannessa warren",
        role: "Tech lead",
        image: "vannessa.jpg",
        content: "Our development velocity increased by 300% since adopting this platform. Its like having a senior developer"
    },
]
export default function Testimonials() {
    return (<section id="testimonials" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">

         <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row items-start gap-8 sm:gap-12 lg:gap-16">
            <div className="text-center lg:w-1/2 w-full lg:text-left">
                <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
               What developers are saying about us
                </h2>
                <p className="text-gray-400 text-base text-xl sm:text-lg max-w-2xl mx-auto">Everything you need to build, test and deploy applications AI-powered development tools.</p>
                 </div>

{/*right side */}

                 <div className="lg:w-1/2 w-full">
                    <div className="space-y-6 sm:space-y-8">{testimonials.map((testimonial, key) => (
                        <div key={key} className="bg-slate-900/50 p-4 sm:p-6 backdrop-blur-sm border border-slate-800 rounded-xl sm:rounded-2xl">
                            <div className="flex items-start space-x-3 sm:space-x-4 ">
                                <div className="flex-shrink-0"><div className="font-bold text-2xl sm:text-3xl lg:text-4xl bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">"</div></div>
                            </div>
                            <div className="flex-grow">
                                <p className="text-white text-base sm:text-lg leading-relaxed mb-3 sm:mb-4">{testimonial.content}</p>
                                <div className="flex space-x-2 items-center sm:space-x-3">
                                    <img src={testimonial.image} alt={testimonial.name} className="w-10 h-10 rounded-full sm:h-12 sm:w-12 object-cover"/>
                                    <div>
                                        <h4 className="text-white font-semibold sm:text-base text-sm">{testimonial.name}</h4>
                                        <p className="text-gray-400 sm:text-sm text-xs">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}</div>
                 </div>

                 </div>
                 </div>
                 </section>)
}