import PostCard from "@/components/cards/PostCard";
import Image from "next/image";

export default function Home() {
  const isLoggedIn = true; // replace with real auth logic

  const posts = [
    {
      id: 1,
      name: "Omar Akhter",
      avatar: "/after5.jpg",
      time: "2h ago",
      content: "Loving the vibes here at Chitta Lake! 🏞",
      image: "/after5.jpg",
      likes: 23,
      comments: [
        {
          name: "Alex Designer",
          avatar: "/after5.jpg",
          text: "Wow! Beautiful!",
        },
        {
          name: "Sam Developer",
          avatar: "/after5.jpg",
          text: "I wish I could visit too!",
        },
      ],
    },
    {
      id: 2,
      name: "Taylor Travels",
      avatar: "/after5.jpg",
      time: "5h ago",
      content: "Exploring new hiking trails this weekend!",
      likes: 15,
      comments: [],
    },
  ];

  return (
    <div className="space-y-4">
      {/* Add Post */}
      {isLoggedIn && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex items-center gap-3">
          <div className="relative h-10 w-10 rounded-full overflow-hidden">
            <Image
              src="/after5.jpg"
              alt="Profile"
              fill
              className="object-cover"
            />
          </div>

          <button className="flex-1 text-left text-gray-500 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full">
            What's on your mind?
          </button>
        </div>
      )}

      {/* All Posts */}
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
