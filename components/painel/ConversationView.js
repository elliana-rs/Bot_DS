import { useState } from "react";
import styles from "./ConversationView.module.css";

export default function ConversationView({ conversation, agents, activeAgentId, onAgentChange, onSend, onTransfer }) {
  const [draft, setDraft] = useState("");
  const [isNote, setIsNote] = useState(false);
  const assignedAgent = agents.find(({ id }) => id === conversation.assignedTo);

  function handleSubmit(event) {
    event.preventDefault();
    const message = draft.trim();
    if (!message) return;
    onSend(message, isNote);
    setDraft("");
  }

  return (
    <section className={styles.chat} aria-label={`Conversa com ${conversation.name}`}>
      <header className={styles.chatHeader}>
        <span className={styles.avatar} aria-hidden="true">{conversation.initials}</span>
        <div className={styles.contact}>
          <h2>{conversation.name} <span>· {conversation.subject}</span></h2>
          <p>{conversation.detail}</p>
        </div>
        <div className={styles.headerActions}>
          {assignedAgent && <span className={styles.assignee}>Responsável: <b>{assignedAgent.name}</b></span>}
          <button className={styles.transferButton} type="button" onClick={onTransfer} aria-label="Transferir conversa para o próximo atendente">
            <span aria-hidden="true">⇄</span> Transferir
          </button>
        </div>
      </header>

      <div className={styles.messages} aria-live="polite">
        {conversation.messages.map((message) => {
          const agent = agents.find(({ id }) => id === message.agentId);
          if (message.author === "note") {
            return (
              <div className={styles.noteRow} key={message.id}>
                <article className={styles.noteMessage}>
                  <div className={styles.messageMeta}>
                    <span className={`${styles.agentTag} ${agent ? styles[agent.tone] : ""}`}>{agent?.name || "Equipe"}</span>
                    <time>{message.time} · nota interna</time>
                  </div>
                  <p>{message.text}</p>
                </article>
              </div>
            );
          }
          const outgoing = message.author === "team";
          return (
            <div className={`${styles.messageRow} ${outgoing ? styles.outgoingRow : ""}`} key={message.id}>
              <article className={`${styles.message} ${outgoing ? styles.outgoing : styles.incoming}`}>
                {outgoing && agent && <span className={`${styles.agentTag} ${styles[agent.tone]}`}>{agent.name}</span>}
                <p>{message.text}</p>
                <time>{message.time}{!outgoing && " · Cliente"}</time>
              </article>
            </div>
          );
        })}
      </div>

      <form className={styles.composer} onSubmit={handleSubmit}>
        <div className={styles.replyAs}>
          <span>Responder como</span>
          {agents.map((agent) => (
            <button
              className={`${styles.agentChoice} ${styles[agent.tone]} ${activeAgentId === agent.id ? styles.activeAgent : ""}`}
              key={agent.id}
              onClick={() => onAgentChange(agent.id)}
              type="button"
              aria-pressed={activeAgentId === agent.id}
            >{agent.name}</button>
          ))}
          <label className={styles.noteToggle}>
            <input checked={isNote} onChange={(event) => setIsNote(event.target.checked)} type="checkbox" />
            Nota interna
          </label>
        </div>
        <div className={styles.composeRow}>
          <label className={styles.srOnly} htmlFor="reply">{isNote ? "Escreva uma nota interna" : "Escreva uma resposta ao cliente"}</label>
          <input
            autoComplete="off"
            id="reply"
            onChange={(event) => setDraft(event.target.value)}
            placeholder={isNote ? "Escreva uma nota para a equipe" : "Escreva a resposta ao cliente"}
            value={draft}
          />
          <button className={styles.sendButton} type="submit" disabled={!draft.trim()}>
            <span aria-hidden="true">➤</span> {isNote ? "Adicionar nota" : "Enviar"}
          </button>
        </div>
      </form>
    </section>
  );
}
