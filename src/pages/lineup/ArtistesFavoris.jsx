import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import PageShell from '../../components/PageShell.jsx'
import { favoris } from '../../data/favoris.js'
import { getStageLogo } from '../../utils/stageLogos.js'

const badgeBg = {
  coral: 'bg-coral-500',
  sun: 'bg-sun-500',
  purple: 'bg-purple-500',
  pool: 'bg-pool-500',
  orange: 'bg-orange-500',
  tropical: 'bg-tropical-500',
  turquoise: 'bg-turquoise-500'
}

const cardBorder = {
  coral: 'border-coral-400/50',
  sun: 'border-sun-400/50',
  purple: 'border-purple-400/50',
  pool: 'border-pool-400/50',
  orange: 'border-orange-400/50',
  tropical: 'border-tropical-400/50',
  turquoise: 'border-turquoise-400/50'
}

function useNow() {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  return now
}

function formatCountdown(diffMs) {
  if (diffMs <= 0) return null
  const totalMin = Math.floor(diffMs / 60000)
  const days = Math.floor(totalMin / (60 * 24))
  const hours = Math.floor((totalMin % (60 * 24)) / 60)
  const minutes = totalMin % 60
  if (days > 0) return `dans ${days}j ${hours}h`
  if (hours > 0) return `dans ${hours}h ${minutes}min`
  return `dans ${minutes} min`
}

export default function ArtistesFavoris() {
  const now = useNow()

  return (
    <PageShell title="Artistes Favoris" emoji="⭐">
      <p className="text-white/80 text-sm -mt-1">
        Qui · Quand · Où — tout ce qu'il faut savoir en un coup d'œil.
      </p>

      {favoris.map((a, i) => {
        const start = new Date(a.datetime).getTime()
        const diff = start - now
        const isNow = diff <= 0 && diff > -90 * 60000 // considéré "en cours" pendant 90min
        const isPast = diff <= -90 * 60000
        const countdown = formatCountdown(diff)

        return (
          <motion.div
            key={a.artist}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isPast ? 0.45 : 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className={`glass-card rounded-2xl p-3.5 flex items-center gap-3 border ${cardBorder[a.color]}`}
          >
            <div
              className={`w-12 h-12 rounded-full ${badgeBg[a.color]} flex items-center justify-center text-white font-display font-extrabold text-lg shrink-0`}
            >
              {a.artist.charAt(0)}
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-display font-bold text-white text-sm truncate">{a.artist}</h3>
              <p className="text-white/70 text-xs">
                {a.day} · {a.time}
              </p>
              {getStageLogo(a.stage) ? (
                <img
                  src={getStageLogo(a.stage)}
                  alt={a.stage}
                  className="h-5 w-auto object-contain rounded mt-1 bg-white"
                />
              ) : (
                <p className="text-white/70 text-xs">{a.stage}</p>
              )}
            </div>

            <div className="text-right shrink-0">
              {isNow && (
                <span className="text-[11px] font-display font-bold text-tropical-300">🔴 En cours</span>
              )}
              {!isNow && !isPast && countdown && (
                <span className="text-[11px] font-display font-semibold text-white/80">{countdown}</span>
              )}
              {isPast && <span className="text-[11px] font-display font-semibold text-white/50">Terminé</span>}
            </div>
          </motion.div>
        )
      })}

      <p className="text-white/50 text-xs text-center mt-1">
        Pas de vraies photos d'artistes pour l'instant (droits d'image) — juste un avatar coloré.
      </p>
    </PageShell>
  )
}
