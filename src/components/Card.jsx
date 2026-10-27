<<<<<<< HEAD
import React from "react"

const Card = ({ title, description,num }) => {
  return (
    <div className="group relative border h-40 w-40 rounded-2xl p-3 m-4
                    hover:scale-105 transition-transform">
=======

import React from "react";

const Card = ({ title, description, num, onDelete }) => {
  return (
    <div className="group relative border h-40 w-40 rounded-2xl p-3 m-4 hover:scale-105 transition-transform">
>>>>>>> 40ffdb2 (delete functionality added)

      <h1 className="bg-blue-600 text-center text-white font-bold uppercase rounded px-1">
        {num}. {title}
      </h1>

      <p className="text-gray-400 mt-2 text-sm break-words line-clamp-3">
        {description}
      </p>

      {/* Delete button */}
<<<<<<< HEAD
      <button
        className="active:scale-90 absolute bottom-1 left-1/2 -translate-x-1/2 w-1/2
           text-xs bg-red-600 text-white px-2 py-1 rounded
           opacity-0 group-hover:opacity-100 transition"
>
        Delete
      </button>
    </div>
  )
}

export default Card
=======

      <button
        onClick={onDelete}
        type="button"
        className="active:scale-90 absolute bottom-1 left-1/2 -translate-x-1/2 w-1/2
    text-xs bg-red-600 text-white px-2 py-1 rounded
    opacity-0 group-hover:opacity-100 transition"
      >
        Delete
      </button>

    </div>
  );
};

export default Card;
>>>>>>> 40ffdb2 (delete functionality added)
