import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { ShoppingCart, Search, Menu, X, User, LogOut } from 'lucide-react'

export default function Navbar({ page, navigate, user, setUser }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')

  async function handleLogout() {
    await supabase.auth.signOut()
    setUser(null)
    navigate('home')
  }

  function handleSearch(e) {
    e.preventDefault()
    if (search.trim()) {
      navigate('products', { search })
    }
  }

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* Лого */}
          <button onClick={() => navigate('home')}
            className="font-bold text-xl text-blue-600">
            IT-Shop
          </button>

          {/* Хайлт — компьютер */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search size={18} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Бараа хайх..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
              />
            </div>
          </form>

          {/* Баруун цэс */}
          <div className="hidden md:flex items-center gap-3">
            <button onClick={() => navigate('products')}
              className="text-sm text-gray-600 hover:text-blue-600 transition">
              Бараа
            </button>
            {user ? (
              <div className="flex items-center gap-2">
                <button onClick={() => navigate('orders')}
                  className="text-sm text-gray-600 hover:text-blue-600 transition flex items-center gap-1">
                  <User size={16} /> {user.email}
                </button>
                <button onClick={handleLogout}
                  className="p-2 rounded-xl hover:bg-gray-100 text-gray-500">
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <button onClick={() => navigate('login')}
                className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm hover:bg-blue-700 transition">
                Нэвтрэх
              </button>
            )}
          </div>

          {/* Гар утас — menu товч */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-xl hover:bg-gray-100">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Гар утас — хайлт */}
        <div className="md:hidden pb-3">
          <form onSubmit={handleSearch}>
            <div className="relative">
              <Search size={18} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Бараа хайх..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
              />
            </div>
          </form>
        </div>

        {/* Гар утас — нээлттэй цэс */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-gray-100 pt-3">
            <button onClick={() => { navigate('products'); setMenuOpen(false) }}
              className="block w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-xl">
              Бараа
            </button>
            {user ? (
              <>
                <button onClick={() => { navigate('orders'); setMenuOpen(false) }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-xl">
                  Захиалгууд
                </button>
                <button onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-50 rounded-xl">
                  Гарах
                </button>
              </>
            ) : (
              <button onClick={() => { navigate('login'); setMenuOpen(false) }}
                className="block w-full text-left px-4 py-2 text-sm text-blue-600 hover:bg-gray-50 rounded-xl">
                Нэвтрэх
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}