import { useState, useEffect } from "react";
import { ThemeToggle } from "./components/ThemeToggle";
import { UserCard, type User } from "./components/UserCard";
import { UserModal } from "./components/UserModal";
import { Users, Loader2, Search } from "lucide-react";
import { motion } from "framer-motion";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchUsers = async (pageNum: number, isInitial = false) => {
    try {
      if (isInitial) setLoading(true);
      const res = await fetch(
        `https://api.freeapi.app/api/v1/public/randomusers?page=${pageNum}&limit=12`,
      );
      const data = await res.json();

      if (data.success) {
        if (isInitial) {
          setUsers(data.data.data);
        } else {
          setUsers((prev) => [...prev, ...data.data.data]);
        }
        setHasMore(data.data.nextPage);
      } else {
        setError("Failed to fetch users");
      }
    } catch (err) {
      setError("An error occurred while fetching users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(1, true);
  }, []);

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchUsers(nextPage);
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      `${user.name.first} ${user.name.last}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.location.country.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500 rounded-lg text-white">
                <Users size={24} />
              </div>
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                UserExplorer
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden sm:block">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500 w-64 text-slate-900 dark:text-slate-100 transition-all"
                />
              </div>
              <ThemeToggle />
            </div>
          </div>
          {/* Mobile search */}
          <div className="mt-4 sm:hidden relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500 w-full text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading && users.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
            <p className="text-slate-500 dark:text-slate-400">
              Loading amazing people...
            </p>
          </div>
        ) : error && users.length === 0 ? (
          <div className="text-center py-20 text-red-500">
            <p className="text-lg font-medium">{error}</p>
            <button
              onClick={() => fetchUsers(1, true)}
              className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
            >
              {filteredUsers.map((user) => (
                <UserCard
                  key={`${user.id}-${user.login?.uuid}`}
                  user={user}
                  onClick={setSelectedUser}
                />
              ))}
            </motion.div>

            {filteredUsers.length === 0 && (
              <div className="text-center py-20 text-slate-500 dark:text-slate-400">
                <p className="text-lg">
                  No users found matching "{searchTerm}"
                </p>
              </div>
            )}

            {hasMore && filteredUsers.length > 0 && !searchTerm && (
              <div className="mt-12 flex justify-center">
                <button
                  onClick={handleLoadMore}
                  disabled={loading}
                  className="px-8 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 text-slate-700 dark:text-slate-300 rounded-full shadow-sm hover:shadow-md transition-all flex items-center gap-2 font-medium disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" /> Loading
                      more...
                    </>
                  ) : (
                    "Load More Users"
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
    </div>
  );
}

export default App;
