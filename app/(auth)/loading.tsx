/**
 * Esqueleto exibido na hora em que o usuário navega entre abas, enquanto o
 * servidor busca os dados. Sem ele a tela antiga ficava parada até a resposta,
 * o que dava a sensação de app travado.
 */
export default function Loading() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 xl:px-12 pt-[max(env(safe-area-inset-top),20px)] lg:pt-10 pb-8" aria-busy="true" aria-label="Carregando">
      <div className="h-4 w-28 rounded-full bg-fill animate-pulse mb-3" />
      <div className="h-9 w-56 rounded-xl bg-fill animate-pulse mb-8" />
      <div className="flex flex-col lg:flex-row gap-3 mb-6">
        <div className="lg:flex-1 h-[88px] rounded-[20px] bg-[#dfe5de] animate-pulse" />
        <div className="flex gap-3 lg:contents">
          {[0, 1, 2].map(i => <div key={i} className="flex-1 h-[72px] lg:h-[88px] rounded-[20px] bg-surface shadow-[var(--shadow-card)] animate-pulse" />)}
        </div>
      </div>
      <div className="rounded-[20px] bg-surface shadow-[var(--shadow-card)] p-5 flex flex-col gap-4">
        {[0, 1, 2, 3, 4].map(i => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-[22px] h-[22px] rounded-full bg-fill animate-pulse" />
            <div className="flex-1 h-4 rounded-full bg-fill animate-pulse" style={{ maxWidth: `${70 - i * 8}%` }} />
            <div className="w-20 h-4 rounded-full bg-fill animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  )
}
