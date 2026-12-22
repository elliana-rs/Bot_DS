import styles from "./ConversationList.module.css";

export default function ConversationList({ conversations, selectedId, onSelect, agents }) {
  return (
    <aside className={styles.sidebar} aria-label="Lista de conversas">
      <div className={styles.heading}>
        <div>
          <h2>Conversas</h2>
          <p>Atendimentos recentes</p>
        </div>
        <span className={styles.total}>{conversations.length}</span>
      </div>
      <div className={styles.list}>
        {conversations.map((conversation) => {
          const assignedAgent = agents.find(({ id }) => id === conversation.assignedTo);
          return (
            <button
              className={`${styles.conversation} ${conversation.id === selectedId ? styles.selected : ""}`}
              key={conversation.id}
              onClick={() => onSelect(conversation.id)}
              type="button"
              aria-current={conversation.id === selectedId ? "true" : undefined}
            >
              <span className={styles.avatar} aria-hidden="true">{conversation.initials}</span>
              <span className={styles.details}>
                <span className={styles.rowTop}>
                  <span className={styles.name}>{conversation.name}</span>
                  {conversation.unread > 0 && <span className={styles.unread} aria-label={`${conversation.unread} mensagens não lidas`}>{conversation.unread}</span>}
                </span>
                <span className={styles.subject}>{conversation.subject}</span>
                <span className={styles.preview}>{conversation.preview}</span>
                {assignedAgent && <span className={`${styles.assigned} ${styles[assignedAgent.tone]}`}>{assignedAgent.name}</span>}
              </span>
            </button>
          );
        })}
      </div>
      <div className={styles.sidebarFooter}><span className={styles.serviceDot} /> Todos os serviços operacionais</div>
    </aside>
  );
}
