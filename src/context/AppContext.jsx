import { createContext, useCallback, useContext, useState } from 'react';
import { designRepository } from '../services/designRepository';
import { useToast } from './ToastContext';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const { showToast } = useToast();
  const [designs, setDesigns] = useState(() => designRepository.listDesigns());
  const [savedInspirationIds, setSavedInspirationIds] = useState(() =>
    designRepository.getSavedInspirationIds()
  );
  const [user, setUser] = useState(() => designRepository.getUser());
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const refreshDesigns = useCallback(() => {
    setDesigns(designRepository.listDesigns());
  }, []);

  const saveDesign = useCallback(
    (project) => {
      const saved = designRepository.saveDesign(project);
      setDesigns(designRepository.listDesigns());
      showToast(`Saved "${saved.name}"`, 'success');
      return saved;
    },
    [showToast]
  );

  const deleteDesign = useCallback(
    (id, name) => {
      const next = designRepository.deleteDesign(id);
      setDesigns(next);
      showToast(`Deleted "${name || 'design'}"`, 'warning');
    },
    [showToast]
  );

  const toggleSavedInspiration = useCallback(
    (inspirationId, title) => {
      const { next, saved } = designRepository.toggleSavedInspiration(inspirationId);
      setSavedInspirationIds(next);
      showToast(
        saved ? `Saved "${title}" to your collection` : `Removed "${title}" from saved`,
        saved ? 'success' : 'warning'
      );
      return saved;
    },
    [showToast]
  );

  const signIn = useCallback(
    (credentials) => {
      const loggedIn = designRepository.signIn(credentials);
      setUser(loggedIn);
      setAuthModalOpen(false);
      showToast(`Signed in as ${loggedIn.name}`, 'success');
      return loggedIn;
    },
    [showToast]
  );

  const signOut = useCallback(() => {
    designRepository.signOut();
    setUser(null);
    showToast('Signed out of DesignLens', 'warning');
  }, [showToast]);

  return (
    <AppContext.Provider
      value={{
        designs,
        savedInspirationIds,
        user,
        authModalOpen,
        setAuthModalOpen,
        refreshDesigns,
        saveDesign,
        deleteDesign,
        toggleSavedInspiration,
        signIn,
        signOut,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
