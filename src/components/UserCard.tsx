import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

export interface User {
  id: number;
  gender: string;
  name: { title: string; first: string; last: string };
  location: {
    street: { number: number; name: string };
    city: string;
    state: string;
    country: string;
  };
  email: string;
  phone: string;
  cell: string;
  dob: { date: string; age: number };
  registered: { date: string; age: number };
  picture: { large: string; medium: string; thumbnail: string };
  nat: string;
  login?: { uuid: string };
}

interface UserCardProps {
  user: User;
  onClick: (user: User) => void;
}

export function UserCard({ user, onClick }: UserCardProps) {
  const fullName = `${user.name.first} ${user.name.last}`;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer border border-slate-100 dark:border-slate-800"
      onClick={() => onClick(user)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="h-24 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
      <div className="px-6 pb-6 relative">
        <div className="flex justify-center -mt-12 mb-4">
          <div className="relative h-24 w-24 rounded-full overflow-hidden border-4 border-white dark:border-slate-900 bg-white dark:bg-slate-800">
            <img
              src={user.picture.large}
              alt={fullName}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className="text-center mb-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
            {fullName}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 capitalize">
            {user.gender} • {user.nat}
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-center text-slate-600 dark:text-slate-300">
            <Mail className="w-4 h-4 mr-3 text-blue-500" />
            <span className="truncate">{user.email}</span>
          </div>
          <div className="flex items-center text-slate-600 dark:text-slate-300">
            <MapPin className="w-4 h-4 mr-3 text-emerald-500" />
            <span className="truncate">
              {user.location.city}, {user.location.country}
            </span>
          </div>
          <div className="flex items-center text-slate-600 dark:text-slate-300">
            <Phone className="w-4 h-4 mr-3 text-rose-500" />
            <span>{user.phone}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
