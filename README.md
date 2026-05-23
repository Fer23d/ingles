# FluencyUp

Aplicativo completo de aprendizado de inglês para brasileiros, feito com React Native, Expo e TypeScript. O app usa dados locais mockados e já tem uma arquitetura preparada para evoluir para backend/API.

## Recursos implementados

- Boas-vindas e onboarding com nível, objetivo e meta diária.
- Home com XP, nível, vidas, sequência diária, progresso semanal e trilha de módulos.
- Navegação por abas: Home, Lições, Revisar, Ranking e Perfil.
- Tela de lição com múltipla escolha, tradução, completar frase, associação, listening e pronúncia simulada.
- Feedback de acerto/erro, perda de vidas, ganho de XP, moedas e bônus de conclusão.
- Loja fictícia com moedas virtuais.
- Perfil com estatísticas e conquistas.
- Revisão inteligente simulada com palavras erradas.
- Dicionário pessoal com busca e favoritos.
- Ranking semanal mockado.
- Configurações com meta diária, lembretes, tema claro/escuro, reset e ações futuras.
- Extras: plano diário, progresso mensal, palavra do dia, frases úteis de viagem, gramática curta e erros comuns.

## Estrutura

```text
src/
  components/    Componentes reutilizáveis
  data/          Módulos, lições, palavras e conteúdos mockados
  navigation/    Stack e abas do React Navigation
  screens/       Telas do aplicativo
  store/         Estado local de progresso/gamificação
  theme/         Tema claro/escuro e integração com navegação
  types/         Tipos TypeScript
  utils/         Cálculo de XP, nível, streak e lições
```

## Instalação

```bash
npm install
npm start
```

Para abrir diretamente:

```bash
npm run android
npm run ios
npm run web
```

## Verificação

```bash
npm run typecheck
```

## Próximos passos para produto real

- Persistir progresso local com AsyncStorage ou SQLite.
- Criar autenticação e perfis reais.
- Conectar módulos, lições, ranking e loja a uma API.
- Adicionar áudio real por exercício e cache offline.
- Integrar notificações reais com Expo Notifications.
- Usar reconhecimento de fala para pronúncia.
- Criar painel administrativo para conteúdo pedagógico.
- Adicionar testes unitários e E2E.
- Implementar analytics de retenção, dificuldade e revisão espaçada.
