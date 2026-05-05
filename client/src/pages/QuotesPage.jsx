import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';

function QuoteCard({ quote }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-left hover:shadow-md transition-shadow">
      <blockquote className="text-gray-800 text-lg italic leading-relaxed mb-4">
        &ldquo;{quote.text}&rdquo;
      </blockquote>
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span className="font-medium text-indigo-600">— {quote.author}</span>
        <span>
          by{' '}
          <span className="font-medium text-gray-600">
            {quote.createdBy?.username || 'Unknown'}
          </span>
        </span>
      </div>
    </div>
  );
}

function AddQuoteModal({ onClose, onAdded }) {
  const [text, setText] = useState('');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/quotes', { text, author });
      onAdded(data);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add quote');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Add a Quote</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quote <span className="text-red-500">*</span>
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-800 resize-none"
              placeholder="Enter the quote text…"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Author
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-800"
              placeholder="Anonymous"
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Adding…' : 'Add Quote'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function QuotesPage() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const { username, token, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }
    fetchQuotes();
  }, [token, navigate]);

  async function fetchQuotes() {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/quotes');
      setQuotes(data);
    } catch {
      setError('Failed to load quotes. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleAdded(newQuote) {
    setQuotes((prev) => [newQuote, ...prev]);
  }

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-indigo-600">Quoate</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600 text-sm hidden sm:block">
              Hello, <span className="font-semibold text-gray-800">{username}</span>
            </span>
            <button
              onClick={() => setShowModal(true)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
            >
              + Add Quote
            </button>
            <button
              onClick={handleLogout}
              className="text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-10">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Inspiring Quotes</h2>
          <p className="text-gray-500">
            {quotes.length} {quotes.length === 1 ? 'quote' : 'quotes'} shared by the community
          </p>
        </div>

        {loading && (
          <div className="flex justify-center py-16">
            <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className="text-red-500 mb-4">{error}</p>
            <button
              onClick={fetchQuotes}
              className="text-indigo-600 hover:underline font-medium"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && quotes.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-5xl mb-4">💬</p>
            <p className="text-lg font-medium">No quotes yet.</p>
            <p className="text-sm mt-1">Be the first to share an inspiring quote!</p>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
          {quotes.map((q) => (
            <QuoteCard key={q._id} quote={q} />
          ))}
        </div>
      </main>

      {showModal && (
        <AddQuoteModal onClose={() => setShowModal(false)} onAdded={handleAdded} />
      )}
    </div>
  );
}
