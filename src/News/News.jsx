import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaCalendarAlt, FaRegEye, FaRegHeart, FaUser } from "react-icons/fa";
import { FiSearch } from 'react-icons/fi';

const News = () => {
    const [allNews, setAllNews] = useState([]);
    const [categories, setCategories] = useState([]);
    const [search, set_search] = useState("");

    const q = search.trim().toLowerCase();
    const filtered_news = q
        ? allNews.filter(
            (news) =>
                news?.title?.toLowerCase().includes(q) ||
                news?.description?.toLowerCase().includes(q) ||
                news?.author?.toLowerCase().includes(q)
        )
        : allNews;

    useEffect(() => {
        axios.get("https://medinhospital.vercel.app/news")
            .then((result) => {
                setAllNews(Array.isArray(result.data) ? result.data : []);
            })
            .catch((err) => console.error(err));

        axios.get("https://medinhospital.vercel.app/categories")
            .then((result) => {
                setCategories(Array.isArray(result.data) ? result.data : []);
            })
            .catch((err) => console.error(err));
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-5 py-2">
            <h1 className="text-4xl text-center font-bold text-blue-900 pb-3">News</h1>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

                <div className="lg:col-span-3 max-w-3xl">

                    {search.trim() && (
                        <div className="mx-5 mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-100 px-4 py-2.5 text-sm text-gray-700">
                            <p>
                                Search results for <span className="font-semibold">"{search}"</span> ({filtered_news.length})
                            </p>
                            <button
                                type="button"
                                onClick={() => set_search("")}
                                className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-700 border hover:bg-gray-50"
                            >
                                Clear
                            </button>
                        </div>
                    )}

                    {filtered_news.length > 0 ? (
                        filtered_news.map((news) => (
                            <div key={news._id} className="bg-white rounded-lg m-5 overflow-hidden shadow hover:shadow-xl duration-300">

                                <img
                                    src={news.image}
                                    alt={news.title}
                                    className="w-full h-[340px] object-cover"
                                />

                                <div className="p-6">

                                    <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">

                                        <div className="flex items-center gap-2">
                                            <FaCalendarAlt className="text-primary" />
                                            <span>{news.date}</span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <FaUser className="text-primary" />
                                            <span>{news.author}</span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <FaRegEye className="text-primary" />
                                            <span>{news.views}</span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <FaRegHeart className="text-pink-500" />
                                            <span>{news.likes}</span>
                                        </div>

                                    </div>

                                    <h2 className="mt-4 text-4xl font-bold text-blue-900 leading-tight">
                                        {news.title}
                                    </h2>

                                    {/* Description */}
                                    <p className="mt-4 text-gray-600 leading-8">
                                        {news.description}
                                    </p>

                                    {/* Button */}
                                    <button className="mt-8 px-8 py-3 rounded-full bg-btn1 text-blue-900 font-semibold hover:bg-primary hover:text-white duration-300">
                                        Read More →
                                    </button>

                                </div>

                            </div>
                        ))
                    ) : (
                        <p className="m-5 text-center text-gray-500 py-10 bg-slate-50 rounded-lg">
                            No news found for "{search}".
                        </p>
                    )}
                </div>

                {/* Right */}
                <div className="space-y-8">
                    <div className="bg-btn2 rounded-md p-3 flex items-center">
                        <input
                            value={search}
                            onChange={(e) => set_search(e.target.value)}
                            type="text"
                            placeholder="Search"
                            className="bg-transparent w-full outline-none text-white placeholder:text-gray-300"
                        />

                        <FiSearch className="text-2xl text-white" />
                    </div>

                    {/* Recent Posts */}
                    <h2 className="text-4xl font-bold text-blue-900 mb-6">
                        Recent Posts
                    </h2>

                    <div className="space-y-5 border border-gray-300 rounded-md p-4">
                        {
                            filtered_news.map((post) => (
                                <div
                                    key={post._id}
                                    className="flex gap-3"
                                >

                                    <img
                                        src={post.image}
                                        alt=""
                                        className="w-20 h-20 rounded object-cover"
                                    />

                                    <div>

                                        <p className="text-primary text-xs">
                                            {post.date}
                                        </p>

                                        <h3 className="text-lg leading-6 text-gray-700">
                                            {post.title}
                                        </h3>

                                    </div>

                                </div>
                            ))
                        }
                    </div>

                    {/* Categories */}
                    <h2 className="text-4xl font-bold text-blue-900 mb-8">
                        Categories
                    </h2>

                    <div className="space-y-8 border border-gray-300 rounded-md p-4">

                        {
                            categories.map((category) => (
                                <div
                                    key={category._id}
                                    className="flex justify-between items-center"
                                >

                                    <span className="text-blue-900">
                                        {category.name}
                                    </span>

                                    <div className="w-7 h-7 rounded-full bg-primary text-white flex justify-center items-center font-semibold">
                                        {category.count}
                                    </div>

                                </div>
                            ))
                        }

                    </div>
                </div>

            </div>
        </div>
    );
};

export default News;