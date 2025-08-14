"use client";
import React from "react";
import Image from "next/image";

const CommentCard = ({ comment }) => {
  return (
    <div className="flex items-start gap-3 py-2">
      <div className="relative h-8 w-8 rounded-full overflow-hidden flex-shrink-0">
        <Image src={comment.avatar} alt={comment.name} fill style={{ objectFit: "cover" }} />
      </div>
      <div className="bg-gray-100 rounded-lg px-3 py-2 flex-1">
        <h4 className="text-sm font-semibold">{comment.name}</h4>
        <p className="text-sm text-gray-700">{comment.text}</p>
      </div>
    </div>
  );
};

export default CommentCard;
