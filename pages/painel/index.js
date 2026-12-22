import { useState } from "react";
import ConversationList from "../../components/painel/ConversationList";
import ConversationView from "../../components/painel/ConversationView";
import styles from "./Painel.module.css";

const team = [
  { id: "edson", name: "Edson FH", initials: "EF", tone: "blue" },
  { id: "rafael", name: "Rafael", initials: "R", tone: "amber" },
  { id: "eliana", name: "Eliana", initials: "E", tone: "lilac" },
];

const initialConversations = [
  {
    id: "marcos",
    name: "Marcos",
    initials: "M",
    subject: "Mercadinho Central",
    detail: "3 caixas · interesse em PDV e estoque",
    preview: "Oi, Marcos! Vou te enviar o contrato para assinatura digital.",
    assignedTo: "eliana",
    unread: 0,
    messages: [
      { id: 1, author: "customer", text: "Boa tarde, quero contratar o sistema de PDV para o meu mercado", time: "14:02" },
      { id: 2, author: "team", agentId: "edson", text: "Boa tarde, Marcos! Posso agendar uma visita técnica pra ver sua estrutura?", time: "14:03" },
      { id: 3, author: "customer", text: "Pode sim, na quinta", time: "14:04" },
      { id: 4, author: "team", agentId: "rafael", text: "Perfeito! Te envio a proposta com os valores ainda hoje.", time: "14:06" },
      { id: 5, author: "customer", text: "Fechado. E o contrato?", time: "14:08" },
      { id: 6, author: "team", agentId: "eliana", text: "Oi, Marcos! Vou te enviar o contrato para assinatura digital.", time: "14:09" },
      { id: 7, author: "note", agentId: "edson", text: "Visita confirmada para quinta, às 9h.", time: "14:12" },
    ],
  },
  {
    id: "ana",
    name: "Ana Paula",
    initials: "AP",
    subject: "Padaria Sol",
    detail: "Dúvidas sobre planos e implantação",
    preview: "Obrigada pelo atendimento!",
    assignedTo: "rafael",
    unread: 2,
    messages: [
      { id: 1, author: "customer", text: "Oi! Gostaria de saber sobre os planos para minha padaria.", time: "14:05" },
      { id: 2, author: "team", agentId: "rafael", text: "Claro, Ana! Quantos caixas vocês usam atualmente?", time: "14:07" },
      { id: 3, author: "customer", text: "Obrigada pelo atendimento!", time: "14:10" },
    ],
  },
  {
    id: "joao",
    name: "João",
    initials: "J",
    subject: "Loja Moda",
    detail: "Novo contato · solicitação de demonstração",
    preview: "Até que horas vocês ficam abertos?",
    assignedTo: "edson",
    unread: 1,
    messages: [
      { id: 1, author: "customer", text: "Até que horas vocês ficam abertos?", time: "13:58" },
    ],
  },
];

function currentTime() {
  return new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(new Date());
}

export default function Painel() {
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedId, setSelectedId] = useState(initialConversations[0].id);
  const [activeAgentId, setActiveAgentId] = useState("eliana");
  const selectedConversation = conversations.find(({ id }) => id === selectedId);

  function handleSelect(id) {
    setSelectedId(id);
    setConversations((current) => current.map((conversation) =>
      conversation.id === id ? { ...conversation, unread: 0 } : conversation
    ));
  }

  function handleSend(text, isNote) {
    const content = text.trim();
    if (!content || !selectedConversation) return;
    const message = {
      id: Date.now(),
      author: isNote ? "note" : "team",
      agentId: activeAgentId,
      text: content,
      time: currentTime(),
    };
    setConversations((current) => current.map((conversation) => conversation.id === selectedId
      ? {
          ...conversation,
          preview: isNote ? conversation.preview : content,
          messages: [...conversation.messages, message],
        }
      : conversation
    ));
  }

  function handleTransfer() {
    if (!selectedConversation) return;
    const currentIndex = team.findIndex(({ id }) => id === selectedConversation.assignedTo);
    const nextAgent = team[(currentIndex + 1) % team.length];
    setConversations((current) => current.map((conversation) => conversation.id === selectedId
      ? { ...conversation, assignedTo: nextAgent.id }
      : conversation
    ));
  }

  return (
    <main className={styles.page}>
      <header className={styles.topbar}>
        <a className={styles.brand} href="/" aria-label="Bot DS, início">
          <span className={styles.brandMark} aria-hidden="true">DS</span>
          <span>DS Soluções <small>Atendimento</small></span>
        </a>
        <div className={styles.topbarRight}>
          <div className={styles.teamPresence} aria-label="3 atendentes online">
            {team.map((agent) => <span className={`${styles.agentPill} ${styles[agent.tone]}`} key={agent.id}>{agent.name}</span>)}
            <span className={styles.onlineCount}><i /> 3 online</span>
          </div>
          <span className={styles.demoBadge}>Demonstração</span>
        </div>
      </header>

      <section className={styles.workspace} aria-label="Painel de atendimento">
        <ConversationList
          conversations={conversations}
          selectedId={selectedId}
          onSelect={handleSelect}
          agents={team}
        />
        {selectedConversation && (
          <ConversationView
            key={selectedConversation.id}
            conversation={selectedConversation}
            agents={team}
            activeAgentId={activeAgentId}
            onAgentChange={setActiveAgentId}
            onSend={handleSend}
            onTransfer={handleTransfer}
          />
        )}
      </section>
      <p className={styles.disclaimer}>Ambiente de demonstração · As mensagens não são enviadas pelo WhatsApp.</p>
    </main>
  );
}
