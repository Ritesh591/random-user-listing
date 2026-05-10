import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Mail,
  MapPin,
  Phone,
  Calendar,
  Clock,
  Smartphone,
} from "lucide-react";
import type { User } from "./UserCard";

interface UserModalProps {
  user: User | null;
  onClose: () => void;
}

export function UserModal({ user, onClose }: UserModalProps) {
  if (!user) return null;
  const fullName = `${user.name.title} ${user.name.first} ${user.name.last}`;
  const joinDate = new Date(user.registered.date).toLocaleDateString();
  const dobDate = new Date(user.dob.date).toLocaleDateString();

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 z-10 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-md"
          >
            <X size={20} />
          </button>

          <div className="h-32 sm:h-48 bg-gradient-to-r from-blue-600 to-indigo-700"></div>

          <div className="px-6 sm:px-10 pb-10">
            <div className="flex flex-col sm:flex-row gap-6 sm:items-end -mt-16 sm:-mt-20 mb-8 relative">
              <div className="h-32 w-32 sm:h-40 sm:w-40 rounded-2xl overflow-hidden border-4 border-white dark:border-slate-900 bg-white dark:bg-slate-800 shadow-xl flex-shrink-0">
                <img
                  src={user.picture.large}
                  alt={fullName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 pb-2">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  {fullName}
                </h2>
                <div className="flex flex-wrap gap-2 text-sm">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 rounded-full font-medium capitalize">
                    {user.gender}
                  </span>
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 rounded-full font-medium">
                    {user.dob.age} years old
                  </span>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 rounded-full font-medium">
                    {user.nat}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h4 className="text-sm font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Contact Information
                </h4>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Mail className="w-5 h-5 mr-4 text-blue-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Email Address
                      </p>
                      <p className="text-slate-900 dark:text-slate-100 font-medium break-all">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="w-5 h-5 mr-4 text-emerald-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Phone Number
                      </p>
                      <p className="text-slate-900 dark:text-slate-100 font-medium">
                        {user.phone}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Smartphone className="w-5 h-5 mr-4 text-purple-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Mobile
                      </p>
                      <p className="text-slate-900 dark:text-slate-100 font-medium">
                        {user.cell}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-sm font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Personal Details
                </h4>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 mr-4 text-rose-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Address
                      </p>
                      <p className="text-slate-900 dark:text-slate-100 font-medium">
                        {user.location.street.number}{" "}
                        {user.location.street.name}
                        <br />
                        {user.location.city}, {user.location.state}
                        <br />
                        {user.location.country}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Calendar className="w-5 h-5 mr-4 text-amber-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Date of Birth
                      </p>
                      <p className="text-slate-900 dark:text-slate-100 font-medium">
                        {dobDate}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Clock className="w-5 h-5 mr-4 text-cyan-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Member Since
                      </p>
                      <p className="text-slate-900 dark:text-slate-100 font-medium">
                        {joinDate}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
