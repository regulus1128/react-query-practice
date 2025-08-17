import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { fetchPostsById } from '../API/api';
import { NavLink, useParams } from 'react-router-dom';

const FetchIndividual = () => {

    const { id } = useParams();

    const { data, isLoading, error, isError } = useQuery({
        queryKey: ['post', id],
        queryFn: () => fetchPostsById(id),
    });

    if(isError) return <h2>Error : {error.message || "Something went wrong!"}</h2>
    if(isLoading) return <h2>Loading...</h2>

    console.log(data);

  return (
    <div className="max-w-3xl mx-auto p-6">
  {/* Card */}
  <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
    {/* Post Header */}
    <h1 className="text-2xl font-bold text-gray-900 mb-2">
      Post ID: {id}
    </h1>

    {/* Title */}
    <p className="text-lg font-semibold text-gray-800 mb-4">
      {data.title}
    </p>

    {/* Body */}
    <p className="text-gray-600 leading-relaxed mb-6">
      {data.body}
    </p>

    {/* Back Button */}
    <NavLink to="/rq">
      <button className="px-5 py-2 cursor-pointer bg-blue-600 text-white rounded-full shadow hover:bg-blue-700 transition-colors duration-200">
        Back to Posts
      </button>
    </NavLink>
  </div>
</div>

  )
}

export default FetchIndividual