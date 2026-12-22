# Muscle Pyramid AI

Plataforma de treinamento, nutrição e avaliação física baseada em princípios gerais de ciência do treinamento e nos conceitos apresentados em *The Muscle and Strength Training Pyramids*.

## Stack
- React + TypeScript + Vite
- PWA instalável
- Dados locais via localStorage
- Integração Firebase e OpenAI via backend seguro: etapas futuras

## Rodar localmente
```bash
npm install
npm run dev
```

## Status — MVP 0.4.0
- Perfil inicial com objetivo, nível, disponibilidade e equipamentos.
- Sugestão geral de exercícios por objetivo.
- Registro de séries, repetições, carga e RIR.
- Avaliação física, histórico e comparativo de medidas.
- Estimativa de metabolismo basal pela equação Mifflin–St Jeor.
- Estimativa de gasto energético diário e meta calórica conforme objetivo.
- Estimativa de proteínas, carboidratos e gorduras, com ajuste manual.
- Consentimento antes de salvar dados nutricionais e opção de apagá-los.
- PWA com ícone SVG.

## Limitações e uso responsável
As estimativas de energia e macronutrientes são aproximadas e não constituem prescrição nutricional, diagnóstico ou aconselhamento clínico. A equação Mifflin–St Jeor usa sexo como variável; ela pode não ser adequada a todas as pessoas. Os fatores de atividade e ajustes por objetivo são pontos de partida, não regras universais. Procure nutricionista para avaliação individual, especialmente em caso de condição clínica, gestação, adolescência ou histórico de transtorno alimentar.

Os dados são armazenados somente no navegador/aparelho atual (localStorage), sem conta, backup ou sincronização. Limpar os dados do navegador pode apagá-los. A IA ainda não está conectada; “Coach IA” é apenas uma indicação de módulo planejado.
