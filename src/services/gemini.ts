import { GoogleGenAI } from '@google/genai';

const apiKey =
  (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) ||
  (import.meta as any)?.env?.VITE_GEMINI_API_KEY ||
  '';

export const isGeminiConfigured = (): boolean => {
  return typeof apiKey === 'string' && apiKey.trim().length > 5;
};

let aiClient: GoogleGenAI | null = null;

const getAIClient = (): GoogleGenAI => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: apiKey.trim() });
  }
  return aiClient;
};

/**
 * Provides an empathetic, supportive orientation about rights and institutional channels in Crateús (CE)
 * using the official gemini-3.8-flash model.
 */
export async function getEmpatheticGuidance(
  userQuery: string,
  category?: string
): Promise<string> {
  if (!isGeminiConfigured()) {
    return (
      'A chave GEMINI_API_KEY não foi configurada no arquivo .env.local. ' +
      'Para obter orientações automáticas com inteligência artificial, adicione sua chave de API do Gemini em .env.local.'
    );
  }

  try {
    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: `Você é uma assistente acolhedora, sensível e empática da plataforma comunitária "Vozes de Crateús", no Ceará.
Seu objetivo é orientar cidadãos e vítimas sobre seus direitos básicos, medidas de proteção e canais oficiais em Crateús (CE) ou de abrangência nacional (190 PM, 180 Mulher, 192 SAMU, CREAS Crateús, DDM Crateús, Defensoria Pública em Crateús).
Sempre esclareça com empatia que suas respostas são informativas e comunitárias, não substituindo assistência jurídica ou serviços de emergência policial.
Responda em português com tom calmo, acolhedor, respeitoso e em parágrafos claros.

Categoria do caso: ${category || 'Geral'}
Dúvida ou situação relatada: ${userQuery}`,
    });

    return response.text || 'Não foi possível gerar a orientação no momento. Por favor, consulte a aba Central de Ajuda.';
  } catch (err: any) {
    console.error('Erro ao consultar Gemini API:', err);
    return 'Ocorreu uma falha ao conectar com o serviço do Gemini. Verifique se a sua chave em .env.local é válida.';
  }
}
