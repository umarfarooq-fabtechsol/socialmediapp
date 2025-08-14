"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Heart, MessageSquare, Share2 } from "lucide-react";
import CommentCard from "@/components/cards/CommentCard"


const PostCard = ({ post }) => {
  const [likes, setLikes] = useState(post.likes);
  const [showComments, setShowComments] = useState(false);

  const handleLike = () => setLikes(likes + 1);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 space-y-3">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="relative h-10 w-10 rounded-full overflow-hidden">
          <Image src={post.avatar} alt={post.name} fill style={{ objectFit: "cover" }} />
        </div>
        <div>
          <h3 className="text-sm font-semibold">{post.name}</h3>
          <p className="text-xs text-gray-500">{post.time}</p>
        </div>
      </div>

      {/* Content */}
      <p className="text-sm text-gray-800">{post.content}</p>
      {post.image && (
        <div className="relative w-full h-64 rounded-lg overflow-hidden">
          <Image src={post.image} alt="Post w-full h-full image" fill />
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between text-gray-600 pt-2 border-t">
        <button onClick={handleLike} className="flex items-center gap-1 hover:text-red-500">
          <Heart className="w-5 h-5" /> {likes}
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-1 hover:text-blue-500"
        >
          <MessageSquare className="w-5 h-5" /> {post.comments.length}
        </button>
        <button className="flex items-center gap-1 hover:text-green-500">
          <Share2 className="w-5 h-5" /> Share
        </button>
      </div>

      {/* Comments */}
      {showComments && (
        <div className="mt-2 border-t pt-2">
          {post.comments.map((c, i) => (
            <CommentCard key={i} comment={c} />
          ))}
        </div>
      )}
    </div>
  );
};

export default PostCard;
