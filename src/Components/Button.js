import React from 'react';

const Button = ({ name }) => {
  return (
    <button className="px-8 py-2 bg-gray-200 rounded-lg  hover:bg-gray-300 ">
      {name}
    </button>
  );
};

export default Button;
