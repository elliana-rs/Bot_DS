# Histórico do projeto Bot DS

Registro das decisões e do trabalho discutidos neste chat, atualizado em 23/12/2026.

## Projeto e frontend

- O projeto é um painel de atendimento para WhatsApp, feito em Next.js e React.
- O frontend existente foi analisado: página inicial e painel de conversas com dados locais de demonstração.
- `imagens/bot_1.jpg` serviu de referência para os recursos: conversas, atendentes, notas internas, transferência e resposta em nome de um atendente.
- As imagens `imagens/imagen_1.png`, `imagen_2.png` e `imagen_3.png` foram usadas para ajustar os estilos dos atendentes.
- O painel foi atualizado com três atendentes de exemplo (Edson FH, Rafael e Eliana), conversas, mensagens, atribuições, indicadores de não lidas, notas internas, transferência demonstrativa e seleção de quem responde.
- O visual foi ajustado com tons suaves, tipografia maior, chips arredondados e layout responsivo.
- As interações ainda são locais; não há integração real com WhatsApp, API ou banco de dados.

## Versionamento

- O `.gitignore` foi revisado para ignorar dependências, artefatos de build, arquivos `.env*` (mantendo `.env.example`) e a pasta `imagens/`.
- `package.json` e `package-lock.json` passaram a ser versionáveis.
- Foi criado o commit local `163b4d1` (`Implementa painel de atendimento Bot DS`).
- O push para `origin/dv1` não foi concluído porque este ambiente não possui credenciais GitHub disponíveis. O commit continua local até a autenticação ser configurada.

## Decisões de backend

- Hospedagem escolhida: Vercel.
- Banco escolhido: MySQL; o usuário já está familiarizado com essa tecnologia.
- Escopo inicial assumido: caixa compartilhada para atendimento humano, sem respostas automáticas na primeira versão.
- A proposta inclui banco, API, autenticação da equipe, integração WhatsApp por webhook e envio de respostas, além de atualizações do painel.
- O projeto está em Next.js 13.1.6. Antes do backend e do deploy, foi recomendado atualizar para uma versão suportada e revisar a versão do Node.
- O MySQL deverá ser hospedado por um provedor externo à Vercel. O provedor ainda não foi escolhido.

## Próximos passos planejados

1. Resolver autenticação GitHub e enviar o commit `163b4d1` para `origin/dv1`.
2. Planejar a atualização do Next.js e do Node, preservando o frontend.
3. Escolher o provedor MySQL e definir conexão/pool adequados à Vercel.
4. Planejar esquema de dados para atendentes, contatos, conversas, mensagens, atribuições, leitura e notas internas.
5. Implementar login, API e conexão do painel ao banco.
6. Integrar entrada e saída pela WhatsApp Business Platform.
7. Definir como atualizar as conversas em tempo real e preparar o deploy.

## Pendências

- Provedor de MySQL.
- Método de atualização do painel (atualização periódica ou serviço realtime).
- Confirmação de conta/número WhatsApp Business e acesso Meta necessários à integração.
- Push do commit local após autenticar o GitHub.
