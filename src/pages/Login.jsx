import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Login({ navigate, setUser }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isRegister, setIsRegister] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (isRegister) {
      const { data, error } = await supabase.auth.signUp({ email, password })
      if (error) {
        setError(error.message)
      } else {
        setUser(data.user)
        navigate('home')
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        setError('Имэйл эсвэл нууц үг буруу байна')
      } else {
        setUser(data.user)
        navigate('home')
      }
    }
    setLoading(false)
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="bg-white rounded-2xl p-8 shadow-sm w-full max-w-sm">
        <h2 className="text-xl font-bold text-gray-800 mb-2 text-center">
          {isRegister ? 'Бүртгүүлэх' : 'Нэвтрэх'}
        </h2>
        <p className="text-sm text-gray-400 text-center mb-6">
          {isRegister ? 'Шинэ хэрэглэгч үүсгэх' : 'IT-Shop-д нэвтрэх'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-gray-500">Имэйл</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="email@example.com"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500">Нууц үг</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? 'Түр хүлээнэ үү...' : isRegister ? 'Бүртгүүлэх' : 'Нэвтрэх'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-4">
          {isRegister ? 'Бүртгэлтэй юу?' : 'Бүртгэлгүй юу?'}
          <button
            onClick={() => { setIsRegister(!isRegister); setError('') }}
            className="text-blue-600 ml-1 hover:underline"
          >
            {isRegister ? 'Нэвтрэх' : 'Бүртгүүлэх'}
          </button>
        </p>
      </div>
    </div>
  )
}