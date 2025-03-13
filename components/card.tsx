import React from "react";

type CardProps = {
  header?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
};

const Card: React.FC<CardProps> = ({ header, description, children }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-200">
      <div className="text-xl font-semibold text-gray-900 mb-2">{header}</div>
      <p className="text-gray-600 mb-4">{description}</p>
      <div>{children}</div>
    </div>
  );
};

export default Card;
