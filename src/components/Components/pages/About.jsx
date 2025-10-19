import React, { useEffect, useState, useRef, useCallback } from 'react';
import { MapPin, Mail, Phone, Printer, Feather, Facebook, Twitter, Instagram, Linkedin, Github, Package, Users, Award, Zap, Heart, Clock, DollarSign, Calendar, Globe, Target, Send } from 'lucide-react';
import Url from "../../../assets/mtjr.png" // شعار المتجر
// =====================================================================
// A. Components & Hooks for Scroll Animations and Effects
// =====================================================================

// Hook to check if an element is visible on screen
const useIntersectionObserver = (elementRef, options) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
            }
        }, options);

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        return () => {
            if (elementRef.current) {
                observer.unobserve(elementRef.current);
            }
        };
    }, [elementRef, options]);

    return isVisible;
};
const mapUrl = `https://maps.google.com/maps?q=F7QW%2B45H,Damascus,Suriye&t=&z=15&ie=UTF8&iwloc=B&output=embed`;

// Counter component (for Statistics Section)
const Counter = ({ end, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const counterRef = useRef(null);
    const isVisible = useIntersectionObserver(counterRef, { threshold: 0.5 });

    useEffect(() => {
        if (!isVisible) return;
        
        let start = 0;
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const value = Math.floor(progress * end);
            setCount(value);
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [end, duration, isVisible]);

    return <span ref={counterRef}>{count.toLocaleString()}</span>;
};

// =====================================================================
// B. Page Data
// =====================================================================

const timelineData = [
    { year: 2010, event: 'البداية: افتتاح أول متجر صغير لمعدات كرة القدم', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuqRIlcXXU-rjgjkRLgeVEHU1ILlyPw9XI-CwnE3VV7yaRyIlEHCjBU4PD4W297K8nxsE&usqp=CAU' },
    { year: 2014, event: 'التوسع: افتتاح المتجر الرئيسي مع تشكيلة كاملة من الكرات والأحذية', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU29mu3PKRs7f90tFNju1vH4Vvb-hPajQOyhP3zRHRG04GxG9V78Z0gtJhZdWAp9p0ogw&usqp=CAU' },
    { year: 2018, event: 'شراكات مع أندية محلية: توفير معدات لاعبي فرق الشباب', image: 'https://alreyadanews.com/wp-content/uploads/2023/03/181926-0.jpg' },
    { year: 2021, event: 'إطلاق المتجر الإلكتروني مع شحن داخلي وخارجي', image: Url },
    { year: 2025, event: 'الريادة: 6 فروع في المدن الرئيسية وأكبر تشكيلة معدات كرة القدم', image: 'https://www.economy-today.com/economy/uploads/2020/09/275121-%D9%83%D9%8A%D9%81-%D9%8A%D8%AA%D9%81%D8%A7%D9%88%D8%B6-%D8%B1%D9%88%D8%A7%D8%AF-%D8%A7%D9%84%D8%A3%D8%B9%D9%85%D8%A7%D9%84-%D9%85%D8%B9-%D8%A7%D9%84%D8%B9%D9%85%D9%84%D8%A7%D8%A1-%D8%AF%D9%88%D9%86-%D8%AA%D9%82%D8%AF%D9%8A%D9%85-%D8%AA%D9%86%D8%A7%D8%B2%D9%84%D8%A7%D8%AA-%D9%88%D8%AA%D8%AE%D9%81%D9%8A%D8%B6-%D8%A7%D9%84%D8%B3%D8%B9%D8%B1%D8%9F.jpg' },
];

const teamMembers = [
    { name: 'أحمد العلي', title: 'المؤسس والمدير التنفيذي', image: 'https://randomuser.me/api/portraits/men/45.jpg' },
    { name: 'سارة منصور', title: 'مديرة التسويق والإبداع', image: 'https://www.shutterstock.com/image-photo/headshot-portrait-attractive-muslim-woman-260nw-1638836779.jpg' },
    { name: 'فهد الحسن', title: 'مدير العمليات والمخازن', image: 'https://randomuser.me/api/portraits/men/33.jpg' },
];

// =====================================================================
// C. Utility Components (Animations & Styling)
// =====================================================================

const GradientText = ({ children, className = '' }) => (
    <span className={`bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-lime-400 to-green-600 ${className}`}>
        {children}
    </span>
);

const Highlight = ({ children }) => (
    <span className="font-extrabold px-1 py-0.5 rounded-md shadow-md bg-green-400/20 text-green-300">
        {children}
    </span>
);

const FadeInOnScroll = ({ children, className = '', delay = 0 }) => {
    const ref = useRef(null);
    const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

    return (
        <div
            ref={ref}
            className={`${className} transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

// =====================================================================
// D. Full Page Component
// =====================================================================

const AboutUsPage = () => {
    const heroTitleRef = useRef(null);

    const storyText = "FootCraft بدأ كحلم شغوف بكرة القدم، متجر صغير يحمل أفضل معدات كرة القدم والملابس الرياضية. مع مرور الوقت، أصبحنا وجهة لكل لاعب محترف وشغوف، نقدم منتجات عالية الجودة تلبي جميع الاحتياجات، من الكرات إلى الأحذية والمستلزمات التدريبية. نحن في FootCraft نؤمن بأن كرة القدم ليست مجرد لعبة، بل أسلوب حياة، ونسعى لنمكن كل لاعب من الوصول لأقصى إمكاناته بأفضل أدوات ممكنة.";
    const [typedText, setTypedText] = useState('');
    const storyRef = useRef(null);
    const isStoryVisible = useIntersectionObserver(storyRef, { threshold: 0.1 });

    useEffect(() => {
        if (!isStoryVisible) {
            setTypedText('');
            return;
        }

        let i = 0;
        const typing = setInterval(() => {
            setTypedText(prev => prev + storyText[i]);
            i++;
            if (i === storyText.length) {
                clearInterval(typing);
            }
        }, 30);

        return () => clearInterval(typing);
    }, [isStoryVisible, storyText]);

    const [hoveredCity, setHoveredCity] = useState(null);
    const mapCities = [
        { name: 'دمشق', top: '70%', left: '20%', info: 'المقر الرئيسي ونقطة البيع الأولى' },
        { name: 'حلب', top: '20%', left: '30%', info: 'فرع الشمال' },
        { name: 'حمص', top: '50%', left: '26%', info: 'نقطة بيع رئيسية' },
        { name: 'اللاذقية', top: '35%', left: '10%', info: 'فرع الساحل' },
        { name: 'حماه', top: '45%', left: '22%', info: 'مركز التوزيع' },
        { name: 'درعا', top: '80%', left: '30%', info: 'فرع الجنوب' },
    ];

    const [hoveredTeam, setHoveredTeam] = useState(null);

    return (
        <div className="min-h-screen bg-gray-900 text-white font-['Cairo']" dir="rtl">
            <style>{`
                .shadow-green {
                    box-shadow: 0 0 30px rgba(34,197,94,0.5);
                }
                .hero-bg {
                    background: linear-gradient(135deg, #1f2937 0%, #000000 100%);
                    position: relative;
                    overflow: hidden;
                }
                .hero-bg::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    right: 0;
                    bottom: 0;
                    left: 0;
                    background: radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.05) 0%, transparent 50%);
                    animation: subtle-pulse 10s infinite alternate;
                }
                @keyframes subtle-pulse {
                    0% { opacity: 0.4; }
                    100% { opacity: 0.7; }
                }
                .typewriter-cursor {
                    animation: blink-caret 1s step-end infinite;
                }
                @keyframes blink-caret {
                    from, to { border-color: transparent }
                    50% { border-color: #22c55e; }
                }
                .highlight-story span {
                    background-image: linear-gradient(90deg, #bbf7d0, #22c55e);
                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;
                }
            `}</style>
            
            <main className="max-w-7xl mx-auto">
                
                {/* Hero Section */}
                <section className="hero-bg py-32 md:py-48 rounded-b-3xl text-center px-4">
                    <FadeInOnScroll delay={100} className="w-full">
                        <h1 ref={heroTitleRef} className="text-5xl sm:text-7xl font-extrabold mb-6 animate-slideInDown">
                            <GradientText className="text-8xl md:text-[9rem]">FootCraft</GradientText>
                            <span className="block mt-4 text-4xl sm:text-6xl text-gray-200">إتقان كرة القدم من قلب مدينتك</span>
                        </h1>
                    </FadeInOnScroll>

                    <FadeInOnScroll delay={300}>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto mt-8">
                            "أفضل معدات كرة القدم لكل لاعب محترف وشغوف"
                        </p>
                    </FadeInOnScroll>
                </section>

                {/* About Story Section */}
                <section className="py-24 px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <FadeInOnScroll className="lg:order-2">
                            <h2 className="text-4xl font-bold mb-6">
                                رحلة <GradientText>FootCraft</GradientText> الرياضية
                            </h2>
                            <p ref={storyRef} className="text-lg text-gray-400 leading-relaxed highlight-story min-h-[10rem]">
                                {typedText}
                                {isStoryVisible && typedText.length < storyText.length && (
                                    <span className="typewriter-cursor border-r-2 border-green-500 ml-1"></span>
                                )}
                            </p>
                        </FadeInOnScroll>

                        <FadeInOnScroll className="lg:order-1 relative p-4 group">
                            <img
                                src="https://mybayutcdn.bayut.com/mybayut/wp-content/uploads/Sports-equipment-stores-in-Sharjah-1-AR22052023.png"
                                alt="متجر FootCraft"
                                className="w-full h-auto rounded-3xl object-cover shadow-2xl border-4 border-green-500/50 transition-all duration-700 ease-in-out group-hover:scale-[1.03] group-hover:shadow-green group-hover:rotate-1"
                                onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x400/4a4a4a/fff?text=Store+Image+Error" }}
                            />
                        </FadeInOnScroll>
                    </div>
                </section>

                {/* Timeline Section */}
                <section className="py-24 px-4">
                    <FadeInOnScroll>
                        <h2 className="text-4xl font-bold text-center mb-16">
                            تطور <GradientText>FootCraft</GradientText> على مر السنوات
                        </h2>
                    </FadeInOnScroll>

                    <div className="relative border-r-4 border-green-500/50 pr-4 ml-2 md:ml-0 md:pr-0 md:pl-4 md:border-l-4 md:border-r-0">
                        {timelineData.map((item, index) => (
                            <FadeInOnScroll key={index} delay={index * 200} className="mb-12 flex items-start justify-end md:justify-start">
                                <div className="absolute right-0 translate-x-1/2 mt-1 w-5 h-5 bg-green-500 rounded-full border-4 border-gray-900 shadow-lg md:left-0 md:-translate-x-1/2"></div>
                                
                                <div className="w-full pl-8 md:pl-0 md:pr-8 text-right md:text-left">
                                    <p className="text-sm font-light text-green-400">{item.year}</p>
                                    <h3 className="text-2xl font-semibold mt-1 mb-3">{item.event}</h3>
                                    <img 
                                        src={item.image} 
                                        alt={`حدث عام ${item.year}`}
                                        className="w-32 h-32 rounded-lg object-cover border-2 border-green-500/50 mt-3 transition duration-500 hover:scale-[1.05] shadow-xl" 
                                    />
                                </div>
                            </FadeInOnScroll>
                        ))}
                    </div>
                </section>

                {/* Statistics Section */}
                <section className="py-24 px-4 bg-gray-800 rounded-2xl relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 50% 10%, rgba(34,197,94,0.1) 0%, transparent 60%)" }}></div>
                    <FadeInOnScroll>
                        <h2 className="text-4xl font-bold text-center mb-16">
                            أرقامنا <GradientText>تتحدث عن FootCraft</GradientText>
                        </h2>
                    </FadeInOnScroll>

                    <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        
                        <div className="p-6 rounded-xl bg-gray-900/50 border border-green-500/30 transition duration-500 hover:scale-[1.05] hover:shadow-green/60 cursor-default">
                            <Users size={40} className="text-green-400 mx-auto mb-3 animate-bounce" />
                            <p className="text-4xl font-extrabold text-white"><Counter end={12000} /></p>
                            <p className="text-sm text-stone-400 mt-2">عملاء سعيدون</p>
                        </div>
                        
                        <div className="p-6 rounded-xl bg-gray-900/50 border border-green-500/30 transition duration-500 hover:scale-[1.05] hover:shadow-green/60 cursor-default">
                            <Package size={40} className="text-green-400 mx-auto mb-3" />
                            <p className="text-4xl font-extrabold text-white"><Counter end={750} /></p>
                            <p className="text-sm text-stone-400 mt-2">منتج رياضي متاح</p>
                        </div>
                        
                        <div className="p-6 rounded-xl bg-gray-900/50 border border-green-500/30 transition duration-500 hover:scale-[1.05] hover:shadow-green/60 cursor-default">
                            <Award size={40} className="text-green-400 mx-auto mb-3" />
                            <p className="text-4xl font-extrabold text-white"><Counter end={12} /></p>
                            <p className="text-sm text-stone-400 mt-2">سنوات خبرة</p>
                        </div>

                        <div className="p-6 rounded-xl bg-gray-900/50 border border-green-500/30 transition duration-500 hover:scale-[1.05] hover:shadow-green/60 cursor-default">
                            <Zap size={40} className="text-green-400 mx-auto mb-3" />
                            <p className="text-4xl font-extrabold text-white"><Counter end={6} /></p>
                            <p className="text-sm text-stone-400 mt-2">فروع في المدن</p>
                        </div>

                    </div>
                </section>

                {/* Team / Vision Section */}
                <section className="py-24 px-4">
                    <FadeInOnScroll>
                        <h2 className="text-4xl font-bold text-center mb-16">
                            فريق <GradientText>FootCraft</GradientText> ورؤيتنا
                        </h2>
                    </FadeInOnScroll>

                    <div className="grid lg:grid-cols-2 gap-12">
                        <FadeInOnScroll delay={200} className="space-y-8">
                            <div>
                                <h3 className="text-3xl font-extrabold mb-4 flex items-center">
                                    <Target size={30} className="text-green-400 ml-3" />
                                    رؤيتنا
                                </h3>
                                <p className="text-gray-400 leading-relaxed">
                                    أن نصبح الوجهة الأولى لمعدات كرة القدم في الشرق الأوسط، مع تقديم <Highlight>أفضل المنتجات</Highlight> وخدمة <Highlight>متميزة للعملاء</Highlight>.
                                </p>
                            </div>
                            <div>
                                <h3 className="text-3xl font-extrabold mb-4 flex items-center">
                                    <Heart size={30} className="text-green-400 ml-3" />
                                    رسالتنا
                                </h3>
                                <p className="text-gray-400 leading-relaxed">
                                    تزويد لاعبي كرة القدم من جميع المستويات بأفضل المعدات، لتمكينهم من تحقيق أقصى أداء ممكن، مع الحفاظ على <Highlight>الأصالة والجودة</Highlight>.
                                </p>
                            </div>
                        </FadeInOnScroll>

                        <div className="grid sm:grid-cols-3 gap-6">
                            {teamMembers.map((member, index) => (
                                <FadeInOnScroll key={index} delay={index * 300} className="text-center group"
                                                onMouseEnter={() => setHoveredTeam(member.name)}
                                                onMouseLeave={() => setHoveredTeam(null)}>
                                    <div className={`relative w-36 h-36 sm:w-full sm:h-auto aspect-square mx-auto rounded-full overflow-hidden mb-3 border-4 ${hoveredTeam === member.name ? 'border-green-400 scale-[1.05] rotate-1 shadow-green' : 'border-gray-700'} transition-all duration-500 ease-in-out`}>
                                        <img 
                                            src={member.image} 
                                            alt={member.name} 
                                            className={`w-full h-full object-cover transition-all duration-500 ${hoveredTeam === member.name ? 'grayscale-0' : 'grayscale'}`}
                                            onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/150x150/d8c190/3b3b3b?text=Team" }}
                                        />
                                    </div>
                                    <p className="text-lg font-bold text-white transition duration-300 group-hover:text-green-400">{member.name}</p>
                                    <p className="text-sm text-gray-500">{member.title}</p>
                                </FadeInOnScroll>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Interactive Map Section */}
                <section className="py-24 px-4">
                    <FadeInOnScroll>
                        <h2 className="text-4xl font-bold text-center mb-16">
                            انتشار <GradientText>FootCraft</GradientText>
                        </h2>
                    </FadeInOnScroll>

                    <div className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-green-500/50 bg-gray-800/80 p-8">
                        <img 
                            src="https://gisgeography.com/wp-content/uploads/2017/09/Syria-Satellite-Map-678x593.jpg"
                            alt="خريطة انتشار FootCraft"
                            className="w-full h-full object-contain opacity-70"
                            onError={(e) => { e.target.onerror = null; e.target.src="https://maps.google.com/maps?q=Damascus,Syria&t=&z=8&ie=UTF8&iwloc=&output=embed" }}
                        />

                        {mapCities.map((city, index) => (
                            <div 
                                key={index} 
                                className="absolute" 
                                style={{ top: city.top, left: city.left }}
                                onMouseEnter={() => setHoveredCity(city)}
                                onMouseLeave={() => setHoveredCity(null)}
                            >
                                <div className="relative w-4 h-4 rounded-full bg-red-600 shadow-lg cursor-pointer transform hover:scale-150 transition duration-300">
                                    <div className="absolute inset-0 rounded-full bg-red-600 animate-ping opacity-75"></div>
                                </div>
                                
                                {hoveredCity?.name === city.name && (
                                    <div className="absolute bottom-full right-1/2 translate-x-1/2 mb-2 p-3 bg-gray-700/90 text-white text-sm rounded-lg shadow-xl animate-fadeIn whitespace-nowrap z-10">
                                        <p className="font-bold text-green-300">{city.name}</p>
                                        <p className="mt-1">{city.info}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Call to Action Section */}
                <section className="py-24 px-4">
                    <div className="bg-gradient-to-r from-stone-900 to-gray-800 rounded-2xl p-12 shadow-2xl border border-green-500/30">
                        <div className="text-center max-w-4xl mx-auto">
                            <FadeInOnScroll delay={100}>
                                <h2 className="text-4xl font-extrabold mb-4">
                                    لا تفوت <GradientText className="text-5xl">أحدث معداتنا</GradientText>
                                </h2>
                            </FadeInOnScroll>

                            <FadeInOnScroll delay={300}>
                                <p className="text-gray-400 mb-8 text-lg">
                                    اشترك في النشرة البريدية لتصلك أحدث المعدات والعروض الرياضية مباشرة إلى بريدك الإلكتروني.
                                </p>
                            </FadeInOnScroll>

                            <FadeInOnScroll delay={500}>
                                <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 sm:space-x-reverse">
                                    <input 
                                        type="email" 
                                        placeholder="أدخل بريدك الإلكتروني هنا"
                                        className="w-full sm:w-auto flex-grow p-3 rounded-lg border-2 border-gray-700 bg-gray-900 text-white focus:ring-green-500 focus:border-green-500 transition duration-300 text-right"
                                    />
                                    <button className="flex items-center justify-center p-3 rounded-lg bg-green-600 text-gray-900 font-bold hover:bg-green-500 transition duration-300 shadow-lg hover:shadow-green/70 transform hover:scale-105">
                                        <Send size={20} className="ml-2" />
                                        اشترك الآن
                                    </button>
                                </div>
                            </FadeInOnScroll>
                        </div>
                    </div>
                </section>

            </main>
        </div>
    );
};

export default AboutUsPage;
