import axios from 'axios';
import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import Doctor from './Doctor';
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search_params, set_search_params] = useSearchParams();

    const search_query = search_params.get("search") || '';

    useEffect(() => {
        setLoading(true);
        axios.get("https://medinhospital.vercel.app/doctors")
            .then((result) => {
                setDoctors(Array.isArray(result.data) ? result.data : []);
            })
            .catch((error) => {
                console.log(error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const filtered_doctors = doctors.filter((doc) => {
        const q = search_query.trim().toLowerCase();
        if (!q) {
            return true;
        }

        return (
            doc?.name?.toLowerCase().includes(q) ||
            doc?.department?.toLowerCase().includes(q) ||
            doc?.specialty?.toLowerCase().includes(q) ||
            doc?.workplace?.toLowerCase().includes(q)
        );
    });

    return (
        <div className="min-h-screen px-4 pb-16">
            <h1 className="text-blue-900 py-10 lg:py-14 text-4xl lg:text-5xl text-center font-bold">
                Our Doctors
            </h1>
             <div className="carousel carousel-center h-50 w-30 my-4 lg:my-10 rounded-box max-w-5xl mx-auto flex">
                            {
                                doctors.map(doctor =>
                                    <div key={doctor._id} className="carousel-item rounded-md overflow-hidden flex flex-col m- shadow-md hover:shadow-2xl duration-300 bg-white">
            
                                        {/* Doctor Image */}
                                        <img src={doctor.image} alt={doctor.name} className="w-full h-[320px] object-cover"
                                        />
            
                                        {/* Content */}
                                        <div className="bg-[#BFD2F8] text-center py px-5">
            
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
                                                    <FaFacebookF/>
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
            

            {/* Active Search Query Indicator */}
            {search_query.trim() && (
                <div className="max-w-7xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-100 px-5 py-3 text-sm text-slate-700">
                    <p>
                        Showing results for{' '}
                        <span className="font-semibold text-blue-900">"{search_query}"</span>{' '}
                        <span className="text-slate-500">({filtered_doctors.length} found)</span>
                    </p>
                    <button
                        type="button"
                        onClick={() => set_search_params({})}
                        className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-xs border border-slate-200 hover:bg-slate-50 transition"
                    >
                        Clear Search
                    </button>
                </div>
            )}

            {/* Doctors Grid */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    <p className="col-span-full text-center text-slate-500 py-10">
                        Loading doctors...
                    </p>
                ) : filtered_doctors.length > 0 ? (
                    <Suspense fallback={<h1 className="col-span-full text-center">loading...</h1>}>
                        {filtered_doctors.map((doctor) => (
                            <Doctor key={doctor._id} doctor={doctor} />
                        ))}
                    </Suspense>
                ) : (
                    <div className="col-span-full text-center py-12 bg-slate-50 rounded-2xl border border-slate-200">
                        <p className="text-base font-medium text-slate-700">
                            No doctors found for "{search_query}".
                        </p>
                        <button
                            type="button"
                            onClick={() => set_search_params({})}
                            className="mt-3 rounded-full bg-secondary px-5 py-2 text-xs font-semibold text-white hover:opacity-90 transition"
                        >
                            Show All Doctors
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Doctors;