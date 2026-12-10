import { CreditCard } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Logos dos bancos (public/images/bancos). Fontes: Wikimedia Commons (arquivos em
 * domínio público) e Simple Icons (CC0) para Nubank, Mercado Pago e PicPay.
 * As marcas pertencem aos respectivos bancos; aqui servem só para identificar o
 * cartão do próprio usuário.
 */
export const LOGOS_BANCOS = ['nubank', 'itau', 'inter', 'c6', 'bradesco', 'santander', 'bb', 'caixa', 'xp', 'mercadopago', 'picpay', 'btg'] as const
export type BancoLogoId = (typeof LOGOS_BANCOS)[number]

/** Logos horizontais (marca escrita) ocupam mais largura com menos margem. */
const HORIZONTAIS: BancoLogoId[] = ['inter', 'c6', 'bradesco', 'santander', 'bb', 'btg']

const PADROES: [RegExp, BancoLogoId][] = [
  [/\bnu\s?bank\b|\broxinho\b|^nu\b/, 'nubank'],
  [/\bitau\b|\bpersonnalit/, 'itau'],
  [/\binter\b/, 'inter'],
  [/\bc6\b/, 'c6'],
  [/\bbradesco\b/, 'bradesco'],
  [/\bsantander\b/, 'santander'],
  [/banco do brasil|^bb\b|\bourocard\b/, 'bb'],
  [/\bcaixa\b/, 'caixa'],
  [/\bxp\b/, 'xp'],
  [/mercado\s?pago/, 'mercadopago'],
  [/\bpicpay\b/, 'picpay'],
  [/\bbtg\b/, 'btg'],
]

/** Descobre o banco pelo nome do cartão ("Nubank Ultravioleta", "Itaú Black"...). */
export function bancoDoNome(nome: string | null | undefined): BancoLogoId | null {
  if (!nome) return null
  const n = nome.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  for (const [re, id] of PADROES) if (re.test(n)) return id
  return null
}

/**
 * Selo do cartão: logo do banco num quadrado branco quando reconhece o banco;
 * senão, ícone de cartão na cor escolhida pelo usuário.
 */
export function BankBadge({ nome, banco, cor, size = 40, className }: {
  nome?: string | null
  banco?: BancoLogoId | null
  cor?: string | null
  size?: number
  className?: string
}) {
  const id = banco ?? bancoDoNome(nome)
  const raio = Math.round(size * 0.28)
  if (id) {
    return (
      <span
        className={cn('inline-flex items-center justify-center bg-white shrink-0 shadow-[0_0_0_1px_rgb(60_74_60/0.08)]', className)}
        style={{ width: size, height: size, borderRadius: raio, padding: Math.round(size * (HORIZONTAIS.includes(id) ? 0.06 : 0.16)) }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/bancos/${id}.svg`} alt="" className="w-full h-full object-contain" loading="lazy" />
      </span>
    )
  }
  return (
    <span
      className={cn('inline-flex items-center justify-center shrink-0', className)}
      style={{ width: size, height: size, borderRadius: raio, backgroundColor: cor ?? '#8faf8f' }}
    >
      <CreditCard size={Math.round(size * 0.45)} className="text-white" />
    </span>
  )
}
