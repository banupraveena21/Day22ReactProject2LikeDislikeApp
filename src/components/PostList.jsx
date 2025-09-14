import { useSelector, useDispatch } from 'react-redux';

export default function PostList() {
  const posts = useSelector(state => state.posts);
  const dispatch = useDispatch();

  const handleLike = (id) => {
    dispatch({ type: 'LIKE_POST', payload: id });
  };

  const handleDislike = (id) => {
    dispatch({ type: 'DISLIKE_POST', payload: id });
  };

  return (
    <div className="p-6 space-y-4">
      {posts.map(post => (
        <div key={post.id} className="bg-white shadow p-4 rounded flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold">{post.title}</h2>
            <p className="text-sm text-gray-500">
              Likes: {post.likes} | Dislikes: {post.dislikes}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => handleLike(post.id)}
              className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
            >
              👍 Like
            </button>
            <button
              onClick={() => handleDislike(post.id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              👎 Dislike
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
