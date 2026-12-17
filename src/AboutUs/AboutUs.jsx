import React, { useEffect, useState } from 'react';
import nurses from './nurse.webp'
import axios from 'axios';
import { FaCircle, FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import doctorTalk from "./doctorsTalk copy.jpg"
import { FaEye, FaHeart } from "react-icons/fa";
import { FiPhoneCall, FiMapPin, FiMail, FiClock, } from "react-icons/fi";



const AboutUs = () => {
    const [ services, setServices ] = useState([]);
    console.log(services)
    const [ doctors, setDoctors ] = useState([]);
    const [ newses, setNewses ] = useState([]);

    console.log(services)
    useEffect(() => {
        axios.get('https://medinhospital.vercel.app/services')
            .then(result => {
                setServices(result.data)

            })
        axios.get('https://medinhospital.vercel.app/doctors')
            .then(result => {
                setDoctors(result.data);
                console.log(result.data)
            })
        axios.get('https://medinhospital.vercel.app/news')
            .then(result => {
                setNewses(result.data);
                console.log(result.data)
            })
    }, [])

    return (
        <div className=''>
            <h1 className='text-blue-900 p-3  lg:p-8 text-5xl text-center'>About Hospital</h1>
            <section className="max-w-7xl  mx-auto px-5 lg:px-10 py-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Left Image */}
                    <div>
                        <img
                            src={nurses}
                            alt="Doctors"
                            className="w-full h-[350px] lg:h-[480px] object-cover"
                        />
                    </div>

                    {/* Right Content */}
                    <div>

                        <p className="uppercase tracking-[4px] text-primary font-bold text-sm mb-3">
                            Welcome To MEDIN General Hospital
                        </p>

                        <h2 className="text-4xl lg:text-6xl font-bold text-blue-900 leading-tight mb-8">
                            Best Care for Your <br /> Good Health
                        </h2>

                        {/* Feature List */}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-10 mb-10">

                            {
                                services.map(ser => <div key={ser._id} className='flex items-center gap-2'>
                                    <div className='bg-btn3 w-4 p-2 rounded-full'></div>
                                    <h1> {ser.title}</h1>
                                </div>)
                            }

                        </div>

                        <p className="text-gray-600 leading-8 mb-6">
                            At Medin Hospital, we are committed to delivering exceptional healthcare with compassion, integrity, and excellence. Our team of experienced doctors, skilled nurses, and dedicated healthcare professionals works tirelessly to provide personalized medical services tailored to every patient's needs. Equipped with modern technology and advanced medical facilities, we strive to ensure accurate diagnosis, effective treatment, and a comfortable healing environment. From preventive care to specialized treatments, our mission is to improve the health and well-being of our community while building lasting trust through quality care and outstanding patient experiences.
                        </p>


                    </div>
                </div>
            </section>
            <div className="carousel w-full rounded-2xl overflow-hidden">

                {/* Slide 1 */}
                <div
                    id="slide1"
                    className="carousel-item relative w-full h-[550px]"
                >
                    <img
                        src={doctorTalk}
                        className="absolute inset-0 w-full h-full object-cover"
                        alt=""
                    />

                    <div className="absolute inset-0 bg-[#1F2B6C]/70"></div>

                    <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-6 text-center">
                        <div className="text-7xl text-white mb-6">❝</div>

                        <p className="max-w-3xl text-lg md:text-xl text-white leading-9">
                            From the moment I arrived, the staff treated me with kindness and professionalism.
                            The doctors explained every step of my treatment clearly, and I felt safe and cared
                            for throughout my recovery.
                        </p>

                        <div className="w-24 h-[2px] bg-white my-7"></div>

                        <h2 className="text-2xl font-bold text-white">
                            Sarah Johnson
                        </h2>

                        <p className="text-primary mt-2">
                            Heart Patient
                        </p>
                    </div>

                    <a
                        href="#slide3"
                        className="btn btn-circle absolute left-6 top-1/2 -translate-y-1/2 z-30 bg-white/20 border-none text-white hover:bg-primary hover:text-black"
                    >
                        ❮
                    </a>

                    <a
                        href="#slide2"
                        className="btn btn-circle absolute right-6 top-1/2 -translate-y-1/2 z-30 bg-white/20 border-none text-white hover:bg-primary hover:text-black"
                    >
                        ❯
                    </a>
                </div>

                {/* Slide 2 */}
                <div
                    id="slide2"
                    className="carousel-item relative w-full h-[550px]"
                >
                    <img
                        src={doctorTalk}
                        className="absolute inset-0 w-full h-full object-cover"
                        alt=""
                    />

                    <div className="absolute inset-0 bg-[#1F2B6C]/70"></div>

                    <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-6 text-center">
                        <div className="text-7xl text-white mb-6">❝</div>

                        <p className="max-w-3xl text-lg md:text-xl text-white leading-9">
                            The medical team provided exceptional care during my surgery.
                            The facilities were clean and the nurses were incredibly supportive.
                        </p>

                        <div className="w-24 h-[2px] bg-white my-7"></div>

                        <h2 className="text-2xl font-bold text-white">
                            Michael Brown
                        </h2>

                        <p className="text-primary mt-2">
                            Orthopedic Patient
                        </p>
                    </div>

                    <a
                        href="#slide1"
                        className="btn btn-circle absolute left-6 top-1/2 -translate-y-1/2 z-30 bg-white/20 border-none text-white hover:bg-primary hover:text-black"
                    >
                        ❮
                    </a>

                    <a
                        href="#slide3"
                        className="btn btn-circle absolute right-6 top-1/2 -translate-y-1/2 z-30 bg-white/20 border-none text-white hover:bg-primary hover:text-black"
                    >
                        ❯
                    </a>
                </div>

                {/* Slide 3 */}
                <div
                    id="slide3"
                    className="carousel-item relative w-full h-[550px]"
                >
                    <img
                        src={doctorTalk}
                        className="absolute inset-0 w-full h-full object-cover"
                        alt=""
                    />

                    <div className="absolute inset-0 bg-[#1F2B6C]/70"></div>

                    <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-6 text-center">
                        <div className="text-7xl text-white mb-6">❝</div>

                        <p className="max-w-3xl text-lg md:text-xl text-white leading-9">
                            I had an excellent experience at this hospital.
                            The appointment process was simple and the staff was very friendly.
                        </p>

                        <div className="w-24 h-[2px] bg-white my-7"></div>

                        <h2 className="text-2xl font-bold text-white">
                            Emily Davis
                        </h2>

                        <p className="text-primary mt-2">
                            General Patient
                        </p>
                    </div>

                    <a
                        href="#slide2"
                        className="btn btn-circle absolute left-6 top-1/2 -translate-y-1/2 z-30 bg-white/20 border-none text-white hover:bg-primary hover:text-black"
                    >
                        ❮
                    </a>

                    <a
                        href="#slide1"
                        className="btn btn-circle absolute right-6 top-1/2 -translate-y-1/2 z-30 bg-white/20 border-none text-white hover:bg-primary hover:text-black"
                    >
                        ❯
                    </a>
                </div>

            </div>

            {/* Dots */}
            <div className="flex justify-center gap-3 mt-6">
                <a href="#slide1" className="w-3 h-3 rounded-full bg-primary"></a>
                <a href="#slide2" className="w-3 h-3 rounded-full bg-gray-300 hover:bg-primary"></a>
                <a href="#slide3" className="w-3 h-3 rounded-full bg-gray-300 hover:bg-primary"></a>
            </div>

            {/* doctors  */}
            {/* doctors  */}
            <h1 className='text-4xl font-semibold text-center mt-15'>doctors</h1>
            <div className="carousel carousel-center my-4 lg:my-10 rounded-box max-w-5xl mx-auto flex">
                {
                    doctors.map(doctor =>
                        <div key={doctor._id} className="carousel-item rounded-md overflow-hidden flex flex-col m-5 shadow-md hover:shadow-2xl duration-300 bg-white">

                            {/* Doctor Image */}
                            <img src={doctor.image} alt={doctor.name} className="w-full h-[320px] object-cover"
                            />

                            {/* Content */}
                            <div className="bg-[#BFD2F8] text-center py-8 px-5">

                                <h2 className="text-3xl font-bold text-blue-900">{doctor.name}
                                </h2>

                                <p className="uppercase tracking-[3px] text-blue-900 mt-2 font-medium">
                                    {doctor.specialist}
                                </p>

                                <div className="flex justify-center gap-4 mt-7">

                                    <a
                                        href={doctor.linkedin}
                                        target="_blank"
                                        className="w-11 h-11 rounded-full bg-[#1F2B6C] flex items-center justify-center text-white hover:bg-primary duration-300"
                                    >
                                        <FaLinkedinIn />
                                    </a>

                                    <a
                                        href={doctor.facebook}
                                        target="_blank"
                                        className="w-11 h-11 rounded-full bg-[#1F2B6C] flex items-center justify-center text-white hover:bg-primary duration-300"
                                    >
                                        <FaFacebookF />
                                    </a>

                                    <a
                                        href={doctor.instagram}
                                        target="_blank"
                                        className="w-11 h-11 rounded-full bg-[#1F2B6C] flex items-center justify-center text-white hover:bg-primary duration-300"
                                    >
                                        <FaInstagram />
                                    </a>

                                </div>
                            </div>

                            {/* Button */}
                            <button className="w-full bg-[#1F2B6C] text-white py-4 text-lg hover:bg-primary duration-300">
                                View Profile
                            </button>
                        </div>)
                }
            </div>




        </div>
    );
};

export default AboutUs;