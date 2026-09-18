import { useRef, useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { FaLinkedin } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { FaGithub } from "react-icons/fa6";
import { useTheme } from "../context/useTheme";
import useMagneticCursor from "../hooks/useMagneticCursor";
import { useIsMobile } from "../hooks/use-mobile";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import AnimatedBackground from "../components/AnimatedBackground";

// Programming quotes array
const programmingQuotes = [
    "Talk is cheap. Show me the code. – Linus Torvalds",
    "Code is like poetry. – Matt Mullenweg",
    "In the end, software is about people. – Anonymous",
    "The best way to predict the future is to invent it. – Alan Kay",
    "Simplicity is the soul of efficiency. – Austin Freeman",
    "The best error message is the one that never shows up. – Thomas Fuchs",
    "First, solve the problem. Then, write the code. – John Johnson",
    "Any fool can write code that a computer can understand. Good programmers write code that humans can understand. – Martin Fowler",
    "The most disastrous thing that you can ever learn is your first programming language. – Alan Kay",
    "Programming isn't about what you know; it's about what you can figure out. – Chris Pine",
    "The only way to learn a new programming language is by writing programs in it. – Dennis Ritchie",
    "It's not a bug – it's an undocumented feature. – Anonymous",
    "Code is like humor. When you have to explain it, it's bad. – Cory House",
    "Clean code always looks like it was written by someone who cares. – Robert C. Martin"
];

const Contact = () => {
    const { darkMode } = useTheme();
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);
    const isMobile = useIsMobile();
    const [buttonRef, isHovered] = useMagneticCursor<HTMLButtonElement>({
        strength: 0.3,
        maxRotation: 5,
        activationDistance: 120,
        transitionSpeed: 0.3,
    });
    
    // State for the random quote
    const [randomQuote, setRandomQuote] = useState("");
    
    // Get a random quote when component mounts
    useEffect(() => {
        const randomIndex = Math.floor(Math.random() * programmingQuotes.length);
        setRandomQuote(programmingQuotes[randomIndex]);
    }, []);

    const sendEmail = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        emailjs.sendForm(
            import.meta.env.VITE_EMAILJS_SERVICE_ID,
            import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            formRef.current!,
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        ).then(
            () => {
                setMessage("Message sent successfully!");
                toast({
                    title: "Success",
                    description: "Message sent successfully!",
                });
                setLoading(false);
                formRef.current?.reset();
            },
            (error) => {
                console.error("Email send error:", error);
                toast({
                    title: "Error",
                    description: "Failed to send message. Please try again.",
                    variant: "destructive",
                });
                setLoading(false);
            }
        );
    };

    return (
        <>
            <div className="background-container">
                <AnimatedBackground darkMode={darkMode} />
            </div>
            
            <div className="relative w-full min-h-screen flex items-center justify-center">
                <div className="relative z-10 px-4 md:px-8 lg:px-20 w-full">
                    {/* Mobile Layout */}
                    {isMobile ? (
                        <div className="flex flex-col">
                            {/* Header Section */}
                            <div className="text-center mb-6">
                                <h1 className="bg-custom-gradient bg-clip-text text-transparent text-4xl font-bold font-roboto pb-2 mb-4">
                                    Let's Connect
                                </h1>

                                <p className={`max-w-2xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-700'} italic mb-4 text-sm px-4`}>
                                    "{randomQuote}"
                                </p>

                                <div className="flex justify-center gap-6 mb-6">
                                    <a href="https://github.com/AyushRawat17-code" 
                                       className="transform hover:scale-110 transition-transform duration-200 p-2"
                                       aria-label="Visit my GitHub profile">
                                        <FaGithub className="size-6" />
                                    </a>
                                    <a href="https://www.linkedin.com/in/ayush-rawat-1luf7/" 
                                       className="transform hover:scale-110 transition-transform duration-200 p-2"
                                       aria-label="Connect on LinkedIn">
                                        <FaLinkedin className="size-6" />
                                    </a>
                                    <a href="mailto:ayushrawat12321@gmail.com" 
                                       className="transform hover:scale-110 transition-transform duration-200 p-2"
                                       aria-label="Send me an email">
                                        <IoMdMail className="size-6" />
                                    </a>
                                </div>
                            </div>

                            {/* Form Section */}
                            <div className="w-full max-w-lg mx-auto">
                                <form 
                                    ref={formRef} 
                                    onSubmit={sendEmail} 
                                    className={`w-full space-y-4 md:space-y-5 p-4 md:p-6 lg:p-8 rounded-2xl shadow-2xl backdrop-blur-sm ${
                                        darkMode 
                                            ? 'bg-neutral-900/80 border border-neutral-700' 
                                            : 'bg-white/90 border border-gray-200'
                                    }`}
                                >
                                    <div>
                                        <label className="sr-only" htmlFor="user_name">Full Name</label>
                                        <input
                                            type="text"
                                            id="user_name"
                                            name="user_name"
                                            placeholder="Your Full Name"
                                            className={`w-full p-3 md:p-4 rounded-xl text-sm md:text-base ${
                                                darkMode 
                                                    ? 'bg-neutral-800/70 border-neutral-600 text-white placeholder-gray-400' 
                                                    : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                            } border-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200`}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="sr-only" htmlFor="user_email">Email Address</label>
                                        <input
                                            type="email"
                                            id="user_email"
                                            name="user_email"
                                            placeholder="your.email@example.com"
                                            className={`w-full p-3 md:p-4 rounded-xl text-sm md:text-base ${
                                                darkMode 
                                                    ? 'bg-neutral-800/70 border-neutral-600 text-white placeholder-gray-400' 
                                                    : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                            } border-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200`}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="sr-only" htmlFor="message">Your Message</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={isMobile ? 4 : 5}
                                            placeholder="Hey Ayush, I wanted to reach out because..."
                                            className={`w-full p-3 md:p-4 rounded-xl text-sm md:text-base resize-none ${
                                                darkMode 
                                                    ? 'bg-neutral-800/70 border-neutral-600 text-white placeholder-gray-400' 
                                                    : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                            } border-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200`}
                                            required
                                        />
                                    </div>
                                    <button
                                        ref={buttonRef}
                                        type="submit"
                                        disabled={loading}
                                        className={`w-full py-3 md:py-4 font-semibold text-sm md:text-base rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${
                                            darkMode 
                                                ? 'bg-white text-black hover:bg-gray-100' 
                                                : 'bg-black text-white hover:bg-gray-800'
                                        } disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl`}
                                    >
                                        {loading ? (
                                            <span className="flex items-center justify-center gap-2">
                                                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                    <path className="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                                </svg>
                                                Sending Message...
                                            </span>
                                        ) : (
                                            "Send Message"
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>
                    ) : (
                        /* Desktop Layout - Text Left, Form Right */
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 max-w-7xl mx-auto items-center">
                            {/* Left Side - Text Content */}
                            <div className="space-y-8">
                                <div>
                                    <h1 className="bg-custom-gradient bg-clip-text text-transparent text-5xl lg:text-6xl font-bold font-roboto pb-2 mb-6">
                                        Let's Connect
                                    </h1>
                                    
                                    <p className={`text-lg lg:text-xl leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-8`}>
                                        I'm always excited to connect with fellow developers, potential collaborators, or anyone interested in discussing technology and innovation.
                                    </p>
                                    
                                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} italic text-base lg:text-lg mb-8`}>
                                        "{randomQuote}"
                                    </p>
                                </div>

                                <div className="flex gap-8 justify-center lg:justify-center mb-8">
                                    <a href="https://github.com/AyushRawat17-code" 
                                       className="transform hover:scale-110 transition-transform duration-200 p-2"
                                       aria-label="Visit my GitHub profile">
                                        <FaGithub className="size-8" />
                                    </a>
                                    <a href="https://www.linkedin.com/in/ayush-rawat-1luf7/" 
                                       className="transform hover:scale-110 transition-transform duration-200 p-2"
                                       aria-label="Connect on LinkedIn">
                                        <FaLinkedin className="size-8" />
                                    </a>
                                    <a href="mailto:ayushrawat12321@gmail.com" 
                                       className="transform hover:scale-110 transition-transform duration-200 p-2"
                                       aria-label="Send me an email">
                                        <IoMdMail className="size-8" />
                                    </a>
                                </div>
                            </div>

                            {/* Right Side - Contact Form */}
                            <div className="w-full">
                                <form 
                                    ref={formRef} 
                                    onSubmit={sendEmail} 
                                    className={`w-full space-y-5 p-6 lg:p-8 rounded-2xl shadow-2xl backdrop-blur-sm ${
                                        darkMode 
                                            ? 'bg-neutral-900/80 border border-neutral-700' 
                                            : 'bg-white/90 border border-gray-200'
                                    }`}
                                >
                                    <div>
                                        <label className="sr-only" htmlFor="user_name">Full Name</label>
                                        <input
                                            type="text"
                                            id="user_name"
                                            name="user_name"
                                            placeholder="Your Full Name"
                                            className={`w-full p-4 rounded-xl text-base ${
                                                darkMode 
                                                    ? 'bg-neutral-800/70 border-neutral-600 text-white placeholder-gray-400' 
                                                    : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                            } border-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200`}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="sr-only" htmlFor="user_email">Email Address</label>
                                        <input
                                            type="email"
                                            id="user_email"
                                            name="user_email"
                                            placeholder="your.email@example.com"
                                            className={`w-full p-4 rounded-xl text-base ${
                                                darkMode 
                                                    ? 'bg-neutral-800/70 border-neutral-600 text-white placeholder-gray-400' 
                                                    : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                            } border-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200`}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="sr-only" htmlFor="message">Your Message</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={5}
                                            placeholder="Hey Ayush, I wanted to reach out because..."
                                            className={`w-full p-4 rounded-xl text-base resize-none ${
                                                darkMode 
                                                    ? 'bg-neutral-800/70 border-neutral-600 text-white placeholder-gray-400' 
                                                    : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                            } border-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200`}
                                            required
                                        />
                                    </div>
                                    <button
                                        ref={buttonRef}
                                        type="submit"
                                        disabled={loading}
                                        className={`w-full py-4 font-semibold text-base rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${
                                            darkMode 
                                                ? 'bg-white text-black hover:bg-gray-100' 
                                                : 'bg-black text-white hover:bg-gray-800'
                                        } disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl`}
                                    >
                                        {loading ? (
                                            <span className="flex items-center justify-center gap-2">
                                                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                    <path className="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                                </svg>
                                                Sending Message...
                                            </span>
                                        ) : (
                                            "Send Message"
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Contact;