import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toggleMenu } from "../Utils/appSlice";
import { YOUTUBE_SEARCH_API } from "../Utils/constant";
import { cacheResults } from "../Utils/SearchSlice";

const Head = () => {
  const [searchquery, setsearchquery] = useState("");
  const [searchsuggetion, setsearchsuggettion] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchCache = useSelector((store) => store.search);


  const dispatch = useDispatch();

  const toggMenuHandler = () => {
    dispatch(toggleMenu());
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchCache[searchquery]) {
        setsearchsuggettion(searchCache[searchquery]);
      } else {
        getsearchsuggetion();
      }
    }, 200);
    return () => {
      clearTimeout(timer);
    };
  }, [searchquery]);

  const getsearchsuggetion = async () => {
    try {
      const data = await fetch(YOUTUBE_SEARCH_API + searchquery);
      const json = await data.json();
      setsearchsuggettion(json[1] || []);

       dispatch(
      cacheResults({
        [searchquery]: json[1],
      })
    );
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    }
   
  };

  return (
    <div className="w-full bg-opacity-95 sticky top-0 z-50 bg-white">
      <div className="grid grid-flow-col items-center px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex col-span-1 items-center space-x-4 sm:space-x-6">
          {" "}
          <img
            onClick={toggMenuHandler}
            className="h-6 sm:h-7 md:h-8 cursor-pointer"
            alt="menu"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0evWy6vmua96UkF8RqHQv-SoBcuu3V9fwZw&s"
          />{" "}
          <Link to="/" className="flex items-center">
            {" "}
            <img
              className="h-5 sm:h-6 md:h-7 cursor-pointer"
              alt="youtube-logo"
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/YouTube_Logo_2017.svg/2560px-YouTube_Logo_2017.svg.png"
            />{" "}
          </Link>{" "}
        </div>

        {/* Search Section */}
        <div className="col-span-10 flex justify-center w-full relative">
          <div className="flex w-full sm:w-3/4 md:w-2/3 lg:w-1/2 relative">
            <input
              type="text"
              value={searchquery}
              className="flex-grow font-medium border border-gray-300 rounded-l-full p-2 sm:p-3 px-4 text-sm sm:text-base focus:outline-none focus:border-blue-500"
              placeholder="Search"
              onChange={(e) => setsearchquery(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            />
            <button className="border border-gray-300 px-4 sm:px-5 rounded-r-full bg-gray-100 hover:bg-gray-200 transition">
              <img
                className="h-5 sm:h-6 md:h-7 cursor-pointer"
                alt="serach icon"
                src="https://cdn-icons-png.flaticon.com/256/159/159848.png"
              />
            </button>

            {/* Search Suggestions Dropdown */}
            {showSuggestions && searchsuggetion.length > 0 && (
              <div className="absolute top-full mt-2 bg-white py-2 px-3 w-full sm:w-[35rem] shadow-lg rounded-lg border border-gray-200 max-h-80 overflow-y-auto">
                <ul>
                  {searchsuggetion.map((s, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 py-2 px-3 hover:bg-gray-100 cursor-pointer text-sm sm:text-base font-medium"
                    >
                      <img
                        className="h-5 sm:h-6 md:h-7"
                        alt="search icon"
                        src="https://cdn-icons-png.flaticon.com/256/159/159848.png"
                      />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* User Icon */}
        <div className="col-span-1 flex justify-end">
          <img
            className="h-6 sm:h-7 md:h-8 cursor-pointer"
            alt="user"
            src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
          />
        </div>
      </div>
    </div>
  );
};

export default Head;
