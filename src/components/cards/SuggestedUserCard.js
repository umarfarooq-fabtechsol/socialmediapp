"use client";
import React, { useState } from "react";
import Image from "next/image";

const SuggestedUserCard = ({ user }) => {
  const [isFollowing, setIsFollowing] = useState(false);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  return (
    <div className="w-full p-2 bg-white rounded-md border border-gray-100 hover:shadow-sm transition-shadow duration-200">
      <div className="flex items-center justify-between gap-2">
        {/* Avatar */}
        <div className="relative h-8 w-8 flex-shrink-0 rounded-full overflow-hidden border border-gray-200">
          <Image
            src={user.avatar}
            alt={user.name}
            fill
            sizes="32px"
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* Name + Bio */}
        <div className="flex-1 min-w-0">
          <h3 className="text-xs font-semibold text-gray-900 truncate">
            {user.name}
          </h3>
          <p className="text-[11px] text-gray-500 truncate">
            {user.bio || `${user.followers} followers`}
          </p>
        </div>

        {/* Follow Button */}
        <button
          onClick={handleFollow}
          className={`text-[10px] px-2 py-0.5 rounded-full ${
            isFollowing
              ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
              : "bg-blue-500 text-white hover:bg-blue-600"
          } transition-colors duration-200`}
        >
          {isFollowing ? "Following" : "Follow"}
        </button>
      </div>

      {/* Interests */}
      {user.interests && (
        <div className="mt-1 flex flex-wrap gap-1">
          {user.interests.slice(0, 2).map((interest, index) => (
            <span
              key={index}
              className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-blue-100 text-blue-800"
            >
              {interest}
            </span>
          ))}
          {user.interests.length > 2 && (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-800">
              +{user.interests.length - 2}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default SuggestedUserCard;
