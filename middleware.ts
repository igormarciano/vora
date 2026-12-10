import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

// Páginas públicas que não dependem de sessão: não gastam ida ao Supabase.
const PUBLIC_STATIC = ['/privacidade', '/termos']
const PUBLIC_AUTH = ['/login', '/cadastro', '/recuperar-senha']

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  if (pathname.startsWith('/auth/') || pathname.startsWith('/api/') || PUBLIC_STATIC.includes(pathname)) {
    return NextResponse.next({ request })
  }

  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // getClaims valida o JWT localmente quando o projeto usa chaves assimétricas
  // (sem ida ao Auth) e renova a sessão quando o token expirou. A verificação
  // completa do usuário continua no layout autenticado (getUser).
  const { data } = await supabase.auth.getClaims()
  const logado = !!data?.claims?.sub

  if (!logado && !PUBLIC_AUTH.includes(pathname) && pathname !== '/') {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (logado && PUBLIC_AUTH.includes(pathname)) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|images|.*\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml)$).*)',
  ],
}
