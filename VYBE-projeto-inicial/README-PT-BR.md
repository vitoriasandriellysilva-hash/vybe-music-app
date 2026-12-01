# VYBE — projeto inicial

Este projeto contém:
- Interface web responsiva para PC e celular.
- Busca de faixas no catálogo público da Apple/iTunes.
- Endpoint `/api/search` executado no servidor da Vercel (a página não chama diretamente a Apple).
- Player para prévias oficiais quando disponíveis.

## Importante sobre as músicas
Este catálogo é para descoberta: ele fornece metadados e prévias promocionais quando disponíveis (normalmente trechos curtos). Não fornece acesso ilimitado a músicas completas. Para tocar faixas completas, será necessário integrar um serviço com licenciamento e cumprir as regras de acesso/autenticação desse fornecedor.

## Como publicar na Vercel (passo a passo)
1. Extraia o ZIP no computador.
2. Crie uma conta gratuita em https://vercel.com/ (ou entre na sua conta).
3. Crie um repositório no GitHub e envie todos os arquivos desta pasta para ele.
4. Na Vercel, clique em **Add New → Project**, conecte o GitHub e escolha o repositório `vybe-music-app`.
5. Mantenha as configurações padrão e clique em **Deploy**.
6. Quando terminar, abra o endereço `.vercel.app` gerado. O VYBE fará uma busca inicial por Anitta; use a caixa de busca para procurar outros artistas.

## Teste local opcional
Requer Node.js instalado:
```bash
npm install
npm install --global vercel
vercel dev
```
Abra o endereço local mostrado no terminal.

## Estrutura
- `index.html`: interface e player.
- `api/search.js`: proxy de busca do catálogo.
- `package.json`: configuração do projeto.
- `vercel.json`: configuração das funções serverless.

## Limitações
A consulta depende da disponibilidade do serviço externo da Apple. Algumas faixas não têm prévia. Este projeto é um ponto de partida funcional, não um serviço de streaming licenciado completo.
