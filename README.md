# Muscle Pyramid AI

Plataforma de treinamento, nutrição e avaliação física baseada nos princípios de ciência do treinamento do livro *The Muscle and Strength Training Pyramids*.

## Stack
- React + TypeScript + Vite
- PWA instalável
- Firebase (próxima etapa)
- OpenAI API via backend seguro (próxima etapa)

## Rodar localmente
```bash
npm install
npm run dev
```

## Status — MVP 0.2.0
- Perfil inicial com objetivo, nível, disponibilidade e equipamentos.
- Sugestão de exercícios por objetivo.\n- Avaliação física com peso, cintura, peitoral, braço, coxa e quadril.\n- Histórico e comparação simples com a avaliação anterior.
- Registro local de séries, repetições, carga e RIR.
- Histórico básico de treinos.
- PWA com ícone SVG.

**Importante:** os dados ficam somente no navegador/aparelho atual (localStorage), sem conta ou sincronização. O plano é uma sugestão geral, não uma prescrição individual. Nutrição completa, avaliações, autenticação, banco de dados e IA conectada ainda serão implementados.
