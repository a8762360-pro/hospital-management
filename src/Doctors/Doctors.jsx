import axios from 'axios';
import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import Doctor from './Doctor';

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search_params, set_search_params] = useSearchParams();

    const search_query = search_params.get("search") || '';

    useEffect(() => {
        setLoading(true);
        axios.get("http://localhost:3000/doctors")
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
            <h1 className="text-secondary py-10 lg:py-14 text-4xl lg:text-5xl text-center font-bold">
                Our Doctors
            </h1>

            {/* Active Search Query Indicator */}
            {search_query.trim() && (
                <div className="max-w-7xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-100 px-5 py-3 text-sm text-slate-700">
                    <p>
                        Showing results for{' '}
                        <span className="font-semibold text-secondary">"{search_query}"</span>{' '}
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