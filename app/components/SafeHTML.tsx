'use client';

import React, { useMemo } from 'react';
import DOMPurify from 'isomorphic-dompurify';

interface SafeHTMLProps {
  htmlContent: string;
  className?: string;
  // Podemos configurar o purificador com rigor ainda maior passando atributos customizados
  allowedTags?: string[]; 
}

/**
 * Componente SafeHTML
 * 
 * Implementa Sanitização DOMPurify (Mitigação de Stored XSS e Reflected XSS).
 * Em um cenário onde a clínica permite "Editores WYSIWYG" pro blog ou comentários, 
 * o HTML renderizado na tela pode quebrar a sessão ou capturar credenciais caso o back injetasse a tag `<script>`.
 * 
 * Este componente intercepta o buffer string "perigoso", e remove completamente Tags de Evento
 * ex: <img src="x" onerror="alert(1)">, antes que o React renderize `dangerouslySetInnerHTML`.
 */
export default function SafeHTML({ htmlContent, className = '', allowedTags }: SafeHTMLProps) {
  
  // Memoriza o processo (pode ser pesado) para evitar repurtificação desnecessária nos re-renders.
  const cleanAndSafeRender = useMemo(() => {
    // Configurações rígidas do Purify
    const domPurifyConfig = allowedTags 
      ? { ALLOWED_TAGS: allowedTags } 
      : { 
          // Configs padrões recomendados: remove tags script, iframe e objects mal-intencionados nativamente.
          USE_PROFILES: { html: true } 
        };

    return DOMPurify.sanitize(htmlContent, domPurifyConfig);
  }, [htmlContent, allowedTags]);

  if (!htmlContent) return null;

  return (
    <div 
      className={className} 
      // Por Next.js regras do React: a renderização passa por 'dangerouslySet...',
      // mas garantimos agora que ele foi lavado pela biblioteca DOMPurify.
      dangerouslySetInnerHTML={{ __html: cleanAndSafeRender }} 
    />
  );
}
