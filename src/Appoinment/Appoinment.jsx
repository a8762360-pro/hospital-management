import React, { use, useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import {
    FaPhoneAlt,
    FaChevronDown,
} from "react-icons/fa";
import { AuthContext } from '../AuthContext/AuthContext';
import useAxiosSecure from '../hook/UseAxiosSeceure';

const Appoinment = () => {
    const { user } = use(AuthContext);
    const { state } = useLocation();
    const axiosSeceure = useAxiosSecure();

    const [ all_doctors, set_all_doctors ] = useState([]);
    const [ selectedDoctor, setSelectedDoctor ] = useState(state?.selectedDoctor || '');
    console.log("dekd", selectedDoctor)
    const [ selectedDepartment, setSelectedDepartment ] = useState(
        state?.selectedDepartment?.toLowerCase() || ''
    );

    console.log(selectedDepartment)

    const handle_doctor_select = (e) => {
        const doctor_name = e.target.name;
        selectedDoctor(doctor_name);
        const found_doctor = all_doctors.find(d => d.name === doctor_name);

        if (found_doctor?.department){
            setSelectedDepartment(found_doctor?.department.toLowerCase());
        }
    }

    useEffect(() => {
        if (state?.selectedDoctor) {
            setSelectedDoctor(state.selectedDoctor);
        }
        if (state?.selectedDepartment) {
            setSelectedDepartment(state.selectedDepartment.toLowerCase());
        }
    }, [ state ]);

    useEffect(() => {
        axiosSeceure.get('/doctors')
            .then(result => {
                set_all_doctors(result.data || []);
            })
            .catch(err => {
                console.log(err);
            });
    }, [ axiosSeceure ]);

    const handleDoctorChange = (e) => {
        const docName = e.target.value;
        setSelectedDoctor(docName);

        const matchedDoc = all_doctors.find((d) => d.name === docName);
        if (matchedDoc?.department) {
            setSelectedDepartment(matchedDoc.department.toLowerCase());
        }
    };

    const handleApponment = (e) => {
        e.preventDefault();
        const status = 'pending';

        const name = e.target.name.value;
        const email = e.target.email.value;
        const number = e.target.number.value;
        const date = e.target.date.value;
        const time = e.target.time.value;
        const message = e.target.message.value;
        const gender = e.target.gender.value;

        const newAppinment = {
            name,
            email,
            patientEmail: email,
            number,
            date,
            message,
            time,
            gender,
            doctor: selectedDoctor,
            department: selectedDepartment,
            status
        };

        const selectedDateTime = new Date(`${newAppinment.date} ${newAppinment.time}`);

        if (selectedDateTime < new Date()) {
            alert("Date or time is invalid");
            return;
        }

        axiosSeceure.post('/appoinments', newAppinment)
            .then(() => {
                alert("Your appointment submitted successfully!");
                e.target.reset();
                setSelectedDoctor('');
                setSelectedDepartment('');
            })
            .catch(err => {
                console.log(err);
                alert("Failed to book appointment");
            });
    };

    // ডাটাবেজ থেকে ইউনিক ডিপার্টমেন্ট বের করা (ফলব্যাকসহ)
    const departments = Array.from(
        new Set([
            "cardiology",
            "neurology",
            "dental",
            "orthopedic",
            ...all_doctors
                .map((d) => d.department?.toLowerCase())
                .filter(Boolean)
        ])
    );
h
    return (
        <div>
            <h1 className='text-blue-900 pb-5 text-5xl text-center font-bold'>Our Doctors</h1>

            <section className="max-w-7xl mx-auto px-5 py-20">
                <div className="grid lg:grid-cols-2 gap-8">
                    <div>
                        <h2 className="text-5xl font-bold text-blue-900">
                            Book an Appointment
                        </h2>

                        <p className="mt-5 text-gray-600 leading-7 max-w-lg">
                            Schedule your visit with our experienced doctors. Fill out the
                            appointment form and our team will contact you shortly to confirm
                            your booking.
                        </p>

                        <form onSubmit={handleApponment} className="mt-10 overflow-hidden rounded-md shadow-lg">
                            <div className="grid md:grid-cols-2">
                                <input
                                    name='name'
                                    required
                                    type="text"
                                    defaultValue={user?.name || ''}
                                    placeholder="Patient Name"
                                    className="bg-btn2 text-white placeholder:text-gray-300 border border-white/20 px-5 py-4 outline-none"
                                />

                                <div className="relative">
                                    <select
                                        name='gender'
                                        required
                                        className="w-full appearance-none bg-btn2 text-white border border-white/20 px-5 py-4 outline-none"
                                    >
                                        <option value="" className='bg-yellow-100 text-black'>Gender</option>
                                        <option value="male" className='bg-yellow-100 text-black'>Male</option>
                                        <option value="female" className='bg-yellow-100 text-black'>Female</option>
                                    </select>

                                    <FaChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2">
                                <input
                                    name='email'
                                    required
                                    type="email"
                                    placeholder="Email"
                                    defaultValue={user?.email || ''}
                                    readOnly={Boolean(user?.email)}
                                    className="bg-btn2 text-white placeholder:text-gray-300 border border-white/20 px-5 py-4 outline-none"
                                />

                                <input
                                    name='number'
                                    required
                                    type="number"
                                    defaultValue={user?.phone || ''}
                                    placeholder="Phone"
                                    className="bg-btn2 text-white placeholder:text-gray-300 border border-white/20 px-5 py-4 outline-none"
                                />
                            </div>

                            {/* Row 3 */}
                            <div className="grid md:grid-cols-2">
                                <input
                                    name='date'
                                    required
                                    type="date"
                                    className="bg-btn2 text-white border border-white/20 px-5 py-4 outline-none [color-scheme:dark]"
                                />

                                <div className="relative">
                                    <select
                                        name='time'
                                        required
                                        className="w-full appearance-none bg-btn2 text-white border border-white/20 px-5 py-4 outline-none"
                                    >
                                        <option value="" className='bg-yellow-100 text-black'>Time</option>
                                        <option value="09:00 am" className='bg-yellow-100 text-black'>09:00 AM</option>
                                        <option value="10:00 am" className='bg-yellow-100 text-black'>10:00 AM</option>
                                        <option value="11:00 am" className='bg-yellow-100 text-black'>11:00 AM</option>
                                        <option value="12:00 pm" className='bg-yellow-100 text-black'>12:00 PM</option>
                                    </select>

                                    <FaChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2">
                                <div className="relative">
                                    <select
                                        required
                                        name='doctor'
                                        value={selectedDoctor}
                                        onChange={handleDoctorChange}
                                        className="w-full appearance-none bg-btn2 text-white border border-white/20 px-5 py-4 outline-none"
                                    >
                                        <option className='bg-yellow-100 text-black' value="">Select Doctor</option>
                                        {all_doctors?.map((d, index) => (
                                            <option
                                                className='bg-yellow-100 text-black'
                                                key={d._id || index}
                                                value={d.name}
                                            >
                                                {d.name}
                                            </option>
                                        ))}
                                    </select>

                                    <FaChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                                </div>

                                <input
                                    name='text'
                                    required
                                    type="text"
                                    placeholder="department of doctor"
                                    defaultValue={selectedDepartment}
                                    readOnly
                                    className="bg-btn2 text-white placeholder:text-gray-300 border border-white/20 px-5 py-4 outline-none"
                                />

                            </div>

                            <textarea
                                name='message'
                                rows="6"
                                placeholder="Message"
                                className="w-full bg-btn2 text-white placeholder:text-gray-300 border border-white/20 px-5 py-4 outline-none resize-none"
                            ></textarea>

                            <button
                                type="submit"
                                className="w-full py-4 bg-btn1 text-blue-900 font-bold hover:bg-primary hover:text-white duration-300 cursor-pointer"
                            >
                                SUBMIT
                            </button>
                        </form>
                    </div>

                    <div className="bg-btn2 text-white rounded-md p-10 shadow-lg">
                        <h2 className="text-5xl font-bold mb-10">
                            Schedule Hours
                        </h2>

                        <div className="space-y-6">
                            {[
                                [ "Monday", "09:00 AM - 07:00 PM" ],
                                [ "Tuesday", "09:00 AM - 07:00 PM" ],
                                [ "Wednesday", "09:00 AM - 07:00 PM" ],
                                [ "Thursday", "09:00 AM - 07:00 PM" ],
                                [ "Friday", "09:00 AM - 07:00 PM" ],
                                [ "Saturday", "09:00 AM - 07:00 PM" ],
                                [ "Sunday", "Closed" ],
                            ].map(([ day, time ]) => (
                                <div
                                    key={day}
                                    className="grid grid-cols-3 items-center justify-between border-b border-white/20 pb-3"
                                >
                                    <span>{day}</span>
                                    <span className="text-xl">—</span>
                                    <span>{time}</span>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-white/30 mt-10 pt-8 flex items-center gap-5">
                            <div className="w-16 h-16 rounded-full border border-white flex justify-center items-center">
                                <FaPhoneAlt className="text-2xl" />
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold">
                                    Emergency
                                </h3>
                                <p className="text-xl">
                                    01812589426 / 018812589426
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Appoinment;