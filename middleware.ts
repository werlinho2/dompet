import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Inicialização da Resposta do Servidor
  const response = NextResponse.next();

  // 1. Content Security Policy (CSP - Evita execução de scripts maliciosos XSS)
  // Permite estilos/imagens de domínios seguros como fonts.googleapis e imagens na Unsplash
  const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-eval' 'unsafe-inline';
    style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
    font-src 'self' https://fonts.gstatic.com;
    img-src 'self' blob: data: https://images.unsplash.com;
    frame-src 'self' https://www.google.com;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    upgrade-insecure-requests;
  `.replace(/\s{2,}/g, ' ').trim(); // Limpeza de quebra de linhas para compilar

  response.headers.set('Content-Security-Policy', cspHeader);

  // 2. Strict-Transport-Security (HSTS - Força conexão HTTPS e evita Man-In-The-Middle)
  // Válido por 2 anos, incluindo subdomínios.
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');

  // 3. X-Content-Type-Options (Evita Sniffing de tipo MIME - proteção contra drive-by downloads)
  response.headers.set('X-Content-Type-Options', 'nosniff');

  // 4. X-Frame-Options (Protege contra Clickjacking bloqueando iFrames não autorizados)
  response.headers.set('X-Frame-Options', 'DENY');

  // 5. Referrer-Policy (Evita vazamento de URL para outros sites)
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  // 6. X-XSS-Protection (Reforço para navegadores legados que não suportam CSP 100%)
  response.headers.set('X-XSS-Protection', '1; mode=block');

  return response;
}

// O Middleware será executado em TODOS os caminhos que derem match (basicamente tudo exceto pastas /_next/ estáticas da build)
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes already set their own specific headers or don't need UI headers)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
