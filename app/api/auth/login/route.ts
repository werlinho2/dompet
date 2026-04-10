import { NextResponse, NextRequest } from 'next/server';
import { z } from 'zod';
import { cookies } from 'next/headers';

// 1. Zod Schema: Define estritamente o formato esperado, blindando contra injeções SQL/NoSQL enviadas disfarçadas de email/password.
const LoginSchema = z.object({
  email: z.string()
    .email({ message: "Formato de e-mail inválido." })
    .max(100, { message: "O e-mail não pode ultrapassar 100 caracteres." }),
  password: z.string()
    .min(8, { message: "Senha precisa de no mínimo 8 caracteres." })
    .max(50, { message: "Senha muito longa." })
    // Regex rigoroso para regras de segurança na senha (Pelo menos um maiúsculo, minúsculo, número e caracter especial)
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, {
      message: "A senha deve conter letras maiúsculas, minúsculas, um número e um caractere especial."
    })
});

// Mini servidor em-memória para Rate Limiting simples (Em produção utilize Redis, Upstash, etc)
// Evita ataque de força bruta / DDoS contra a rota de Login
const rateLimitMap = new Map<string, { count: number; lastReq: number }>();

function ipRateLimiter(ip: string): boolean {
  const windowMs = 15 * 60 * 1000; // 15 Minutos de janela
  const limit = 5; // Limite de 5 tentativas

  const agora = Date.now();
  const registroAcumulado = rateLimitMap.get(ip);

  if (!registroAcumulado) {
    rateLimitMap.set(ip, { count: 1, lastReq: agora });
    return true; // Permitido
  }

  // Reseta contador se já passou a janela de tempo
  if (agora - registroAcumulado.lastReq > windowMs) {
    rateLimitMap.set(ip, { count: 1, lastReq: agora });
    return true; 
  }

  // Checa limite de estourou
  if (registroAcumulado.count >= limit) {
    return false; // BLOQUEADO
  }

  // Incrementa contagem
  registroAcumulado.count += 1;
  registroAcumulado.lastReq = agora;
  return true;
}


export async function POST(req: NextRequest) {
  try {
    // Pegar o IP do cliente (Normalmente proveniente do header x-forwarded-for caso proxyes cloudflare/vercel)
    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';

    // 2. Proteção de Rate Limit (Força Bruta) executada PRIMEIRO antes do Parse
    const isAllowed = ipRateLimiter(ip);
    if (!isAllowed) {
      return NextResponse.json(
        { error: "Muitas tentativas de login. Sua rede foi bloqueada temporariamente, aguarde 15 minutos." }, 
        { status: 429 }
      );
    }

    // Pega o corpo da mensagem blindando possível erro JSON
    const body = await req.json().catch(() => null);

    if (!body) {
      return NextResponse.json({ error: "Sintaxe JSON malformada." }, { status: 400 });
    }

    // 3. Validação do Zod no Corpo do Request
    // safeParse não explode a thread caso erro, apenas mapeia e rejeita
    const validationResult = LoginSchema.safeParse(body);

    if (!validationResult.success) {
      // Rejeita requisição não amigável extraindo estritamente a mensagem de Erro
      const mappedErrors = validationResult.error.issues.map(issue => ({
        path: issue.path.join('.'),
        message: issue.message
      }));
      
      return NextResponse.json(
        { error: "Campos inválidos", details: mappedErrors }, 
        { status: 422 }
      );
    }

    // --- (Nesse momento os dados são 100% limpos, email/password do validationResult.data) ---
    // Simulação do backend conferindo BD
    const { email, password } = validationResult.data;
    
    // (Lógica de Auth Omitida...)

    // 4. Entrega Segura do Token (SET-COOKIE Blindado Owasp)
    // Se o backend autenticou, passamos a configurar a Session 
    
    const tokenSeguroSimulado = "jwt-k123jasd980f7yasc.asd8sa7f0s...[Assinado]";

    const res = NextResponse.json({ message: "Login Executado Com Sucesso" }, { status: 200 });

    // Manipulando Set-Cookie corretamente com as flags recomendadas
    res.cookies.set({
      name: 'dompet-session-token',
      value: tokenSeguroSimulado,
      httpOnly: true, // IMPORTANTÍSSIMO: Bloqueia leitura via document.cookie contra roubo por XSS!
      secure: process.env.NODE_ENV === 'production', // Apenas passa o Cookie se a conexão for criptografada no frontend HTTPS
      sameSite: 'lax', // Bloqueia perfeitamente CSRF enviando de origens desconhecidas na requisição
      path: '/',
      maxAge: 60 * 60 * 24 // 1 dia de limite 
    });

    return res;

  } catch (error) {
    // Resgate Global em caso de fatal para nunca expor o Stack Trace ao Invasor.
    return NextResponse.json(
      { error: "Erro interno no processamento." }, 
      { status: 500 }
    );
  }
}
