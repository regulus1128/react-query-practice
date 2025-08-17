import { keepPreviousData, useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";

const FetchRQ = () => {
  const getPostsData = async (pageNumber) => {
    try {
      const res = await axios.get(
        `https://jsonplaceholder.typicode.com/posts?_start=${pageNumber}&_limit=3`
      );
      // console.log(res);
      return res.data;
    } catch (error) {
      console.log(error);
      return [];
    }
  };

  const [pageNo, setPageNo] = useState(0);
  const { data, isError, isLoading, error, placeholderData } = useQuery({
    queryKey: ["posts", pageNo], // useState
    //? whatever we pass into the query key, if it changes then only the component re renders
    queryFn: () => getPostsData(pageNo), // useEffect, do not call the function
    placeholderData: keepPreviousData,
    // staleTime: 5000,
    // refetchInterval: 5000,
    // refetchIntervalInBackground: true
  });

  if (isError)
    return <h2>Error : {error.message || "Something went wrong!"}</h2>;
  if (isLoading) return <h2>Loading...</h2>;

  return (
    <div className="max-w-2xl mx-auto p-4">
      <ul className="space-y-4">
        {data?.map((curElem) => {
          const { id, title, body } = curElem;
          return (
            <li
              key={id}
              className="bg-white shadow-md rounded-lg p-4 border border-gray-200 hover:shadow-lg transition-shadow duration-200"
            >
              <NavLink to={`/rq/${id}`}>
                <p className="text-lg font-semibold text-gray-800 mb-2">
                  {title}
                </p>
                <p className="text-gray-600 leading-relaxed">{body}</p>
              </NavLink>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-center space-x-4 mt-6">
        {/* Prev Button */}
        <button
          disabled={pageNo === 0}
          onClick={() => setPageNo((prev) => prev - 3)}
          className={`px-4 py-2 rounded-full text-sm font-medium shadow 
      transition-colors duration-200
      ${
        pageNo === 0
          ? "bg-gray-200 text-gray-400 cursor-not-allowed"
          : "bg-cyan-500 text-white hover:bg-cyan-700"
      }`}
        >
          Previous
        </button>

        {/* Page Number */}
        <span className="text-gray-700 font-semibold">
          Page {pageNo / 3 + 1}
        </span>

        {/* Next Button */}
        <button
          onClick={() => setPageNo((prev) => prev + 3)}
          className="px-4 py-2 rounded-full text-sm font-medium shadow 
      bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default FetchRQ;
