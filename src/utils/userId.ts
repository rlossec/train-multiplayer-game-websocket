/**
 * Utilitaires pour la gestion des IDs utilisateur côté client
 * Système simple sans authentification
 */

const USER_ID_KEY = "quiz_game_user_id";
const USER_SESSION_KEY = "quiz_game_user_session";

export interface UserSession {
  userId: string;
  userName: string;
  userColor: string;
  createdAt: number;
  lastActivity: number;
}

/**
 * Génère un ID utilisateur unique basé sur :
 * - Timestamp actuel
 * - Random string
 * - User agent (pour éviter les collisions entre onglets)
 */
function generateUserId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  const userAgent = navigator.userAgent.slice(-4).replace(/[^a-zA-Z0-9]/g, "");

  return `user_${timestamp}_${random}_${userAgent}`;
}

/**
 * Génère un websocket_id unique pour la connexion WebSocket
 */
export function generateWebSocketId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 6);

  return `ws_${timestamp}_${random}`;
}

/**
 * Récupère ou crée un ID utilisateur persistant
 * Utilise localStorage pour persister entre les sessions
 */
export function getOrCreateUserId(): string {
  try {
    // Vérifier si un ID existe déjà dans localStorage
    const existingId = localStorage.getItem(USER_ID_KEY);
    if (existingId) {
      return existingId;
    }

    // Créer un nouvel ID
    const newId = generateUserId();
    localStorage.setItem(USER_ID_KEY, newId);

    console.log("🆔 Nouvel ID utilisateur créé:", newId);
    return newId;
  } catch (error: unknown) {
    // Fallback si localStorage n'est pas disponible
    console.warn(
      "⚠️ localStorage non disponible, utilisation d'un ID temporaire"
    );
    console.error(error);
    return generateUserId();
  }
}

/**
 * Crée une session utilisateur avec nom et couleur
 */
export function createUserSession(
  userName: string,
  userColor: string
): UserSession {
  const userId = getOrCreateUserId();

  const session: UserSession = {
    userId,
    userName,
    userColor,
    createdAt: Date.now(),
    lastActivity: Date.now(),
  };

  try {
    localStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
  } catch {
    console.warn("⚠️ Impossible de sauvegarder la session utilisateur");
  }

  console.log("👤 Session utilisateur créée:", session);
  return session;
}

/**
 * Récupère la session utilisateur actuelle
 */
export function getCurrentUserSession(): UserSession | null {
  try {
    const sessionData = localStorage.getItem(USER_SESSION_KEY);
    if (!sessionData) return null;

    const session = JSON.parse(sessionData) as UserSession;

    // Mettre à jour la dernière activité
    session.lastActivity = Date.now();
    localStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));

    return session;
  } catch {
    console.warn("⚠️ Impossible de récupérer la session utilisateur");
    return null;
  }
}

/**
 * Met à jour la session utilisateur (nom, couleur)
 */
export function updateUserSession(
  userName: string,
  userColor: string
): UserSession {
  const currentSession = getCurrentUserSession();

  if (currentSession) {
    // Mettre à jour la session existante
    const updatedSession: UserSession = {
      ...currentSession,
      userName,
      userColor,
      lastActivity: Date.now(),
    };

    try {
      localStorage.setItem(USER_SESSION_KEY, JSON.stringify(updatedSession));
    } catch {
      console.warn("⚠️ Impossible de mettre à jour la session utilisateur");
    }

    return updatedSession;
  } else {
    // Créer une nouvelle session
    return createUserSession(userName, userColor);
  }
}

/**
 * Supprime la session utilisateur (déconnexion)
 */
export function clearUserSession(): void {
  try {
    localStorage.removeItem(USER_SESSION_KEY);
    console.log("👋 Session utilisateur supprimée");
  } catch {
    console.warn("⚠️ Impossible de supprimer la session utilisateur");
  }
}

/**
 * Vérifie si une session utilisateur existe
 */
export function hasUserSession(): boolean {
  return getCurrentUserSession() !== null;
}

/**
 * Récupère l'ID utilisateur actuel (pour compatibilité)
 */
export function getCurrentUserId(): string {
  const session = getCurrentUserSession();
  return session?.userId || getOrCreateUserId();
}

/**
 * Récupère les informations utilisateur actuelles
 */
export function getCurrentUserInfo(): {
  id: string;
  name: string;
  color: string;
  websocket_id: string;
} | null {
  const session = getCurrentUserSession();
  if (!session) return null;

  return {
    id: session.userId,
    name: session.userName,
    color: session.userColor,
    websocket_id: generateWebSocketId(), // Nouveau websocket_id à chaque connexion
  };
}
