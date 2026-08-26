import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Instagram, Twitter, Facebook, Sparkles } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center text-white text-lg">
                🍔
              </div>
              <span className="text-xl font-extrabold text-white">FoodGuide</span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Discover top-rated culinary delights from the finest local restaurants, delivered with lightning speed.
            </p>
            <div className="flex items-center gap-3 text-slate-400 pt-2">
              <a href="#instagram" className="p-2 rounded-lg bg-slate-800 hover:text-white hover:bg-slate-700 transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#twitter" className="p-2 rounded-lg bg-slate-800 hover:text-white hover:bg-slate-700 transition-colors">
                <Twitter size={16} />
              </a>
              <a href="#facebook" className="p-2 rounded-lg bg-slate-800 hover:text-white hover:bg-slate-700 transition-colors">
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Discover</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/restaurants" className="hover:text-white transition-colors">
                  Popular Restaurants
                </Link>
              </li>
              <li>
                <Link to="/restaurants?cuisine=Pizza" className="hover:text-white transition-colors">
                  Wood-Fired Pizza
                </Link>
              </li>
              <li>
                <Link to="/restaurants?cuisine=Indian" className="hover:text-white transition-colors">
                  Indian Curries & Biryani
                </Link>
              </li>
              <li>
                <Link to="/restaurants?cuisine=Burgers" className="hover:text-white transition-colors">
                  Artisanal Smash Burgers
                </Link>
              </li>
            </ul>
          </div>

          {/* Partner & Business */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">For Partners</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/register" className="hover:text-white transition-colors">
                  Partner with FoodGuide
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Restaurant Owner Login
                </Link>
              </li>
              <li>
                <Link to="/admin/dashboard" className="hover:text-white transition-colors">
                  Administration Console
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter & Location */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Stay Hungry</h4>
            <p className="text-xs text-slate-400 mb-3">
              Subscribe for exclusive chef specials and weekly flash discounts.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email address"
                className="w-full px-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500"
              />
              <button className="px-3 py-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl transition-colors flex-shrink-0">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} FoodGuide Inc. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart size={14} className="text-rose-500 fill-rose-500" />
            <span>for food lovers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
