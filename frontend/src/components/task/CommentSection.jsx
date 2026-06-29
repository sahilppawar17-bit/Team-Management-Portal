import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getComments, addComment, deleteComment } from '../../services/taskService';
import { Send, Trash2, MessageSquare, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const CommentSection = ({ taskId }) => {
  const dispatch = useDispatch();
  const { comments } = useSelector((state) => state.tasks);
  const { user } = useSelector((state) => state.auth);
  
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (taskId) {
      setLoading(true);
      dispatch(getComments(taskId))
        .catch(() => {
          toast.error('Failed to load task discussion board.');
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [taskId, dispatch]);

  const handlePostComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      setAdding(true);
      await dispatch(addComment(taskId, commentText.trim()));
      setCommentText('');
      toast.success('Comment posted.');
    } catch (err) {
      toast.error('Could not post comment.');
    } finally {
      setAdding(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (window.confirm('Delete this comment?')) {
      try {
        await dispatch(deleteComment(taskId, commentId));
        toast.success('Comment deleted.');
      } catch (err) {
        toast.error('Could not delete comment.');
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
        <MessageSquare className="h-4 w-4 text-indigo-500" />
        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">Discussion Thread</h4>
      </div>

      {/* Discussion List */}
      <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
        {loading ? (
          <div className="flex justify-center py-6">
            <Loader2 className="h-5 w-5 animate-spin text-indigo-500" />
          </div>
        ) : comments.length === 0 ? (
          <p className="text-[10px] text-slate-400 text-center py-4">No comments posted yet. Start the conversation!</p>
        ) : (
          comments.map((c) => {
            const isCommentOwner = c.user && c.user._id === user?._id;
            return (
              <div key={c._id} className="flex gap-2.5 text-[11px] leading-relaxed group">
                <div className="h-6.5 w-6.5 rounded-full bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center font-bold text-[10px] text-indigo-500 overflow-hidden shrink-0 border border-slate-205 dark:border-slate-800">
                  {c.user?.avatar ? (
                    <img
                      src={c.user.avatar.startsWith('http') ? c.user.avatar : `http://localhost:5000${c.user.avatar}`}
                      alt={c.user?.name}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(c.user?.name)}&background=6366f1&color=fff`;
                      }}
                    />
                  ) : (
                    c.user?.name?.charAt(0).toUpperCase()
                  )}
                </div>
                
                <div className="flex-1 bg-slate-50 dark:bg-slate-900 rounded-2xl px-3.5 py-2.5 relative">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-slate-700 dark:text-slate-205">{c.user?.name}</span>
                    <span className="text-[9px] text-slate-400">
                      {new Date(c.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-slate-650 dark:text-slate-350">{c.content}</p>
                  
                  {isCommentOwner && (
                    <button
                      onClick={() => handleDeleteComment(c._id)}
                      className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 rounded transition-all"
                      title="Delete comment"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Input Box */}
      <form onSubmit={handlePostComment} className="flex gap-2">
        <input
          type="text"
          placeholder="Share progress updates or questions..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          className="flex-1 rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 py-2 px-3 text-[11px] outline-none transition-all focus:bg-white dark:focus:bg-slate-950 focus:border-indigo-550 text-slate-800 dark:text-slate-200"
        />
        <button
          type="submit"
          disabled={adding || !commentText.trim()}
          className="rounded-xl bg-indigo-600 hover:bg-indigo-705 disabled:opacity-50 text-white p-2 w-9 h-9 flex items-center justify-center shadow shadow-indigo-500/10 active:scale-[0.98] transition-all"
        >
          {adding ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </button>
      </form>

    </div>
  );
};

export default CommentSection;
