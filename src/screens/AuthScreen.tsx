import React, { useState } from 'react';
import { Bus, Eye, EyeOff, Loader2 } from 'lucide-react';

interface AuthScreenProps {
  onAuthenticate: (mode: 'login' | 'signup' | 'guest', identifier?: string) => void;
}

export function AuthScreen({ onAuthenticate }: AuthScreenProps) {
  const [identifier, setIdentifier] = useState('rado.rakoto@etu.mg');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [loadingAction, setLoadingAction] = useState<'login' | 'signup' | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (mode: 'login' | 'signup') => {
    if (!identifier.trim() || !password.trim()) {
      setErrorMsg('Renseignez votre identifiant et votre mot de passe.');
      return;
    }
    setErrorMsg('');
    setLoadingAction(mode);
    window.setTimeout(() => {
      setLoadingAction(null);
      onAuthenticate(mode, identifier.trim());
    }, 450);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 px-5 pt-10 pb-8 overflow-y-auto no-scrollbar">
      {/* En-tête de marque sobre */}
      <div className="flex flex-col items-start mb-8">
        <div className="w-14 h-14 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-sm mb-4">
          <Bus className="w-7 h-7 stroke-[2.2]" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          BeTax
        </h1>
        <p className="mt-1.5 text-base text-slate-600 leading-snug">
          Lignes, attente et places libres en taxi-be à Antananarivo.
        </p>
      </div>

      {/* Formulaire principal */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit('login');
        }}
        className="flex flex-col gap-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs"
      >
        <div>
          <label
            htmlFor="auth-identifier"
            className="block text-sm font-semibold text-slate-800 mb-1.5"
          >
            Email ou téléphone
          </label>
          <input
            id="auth-identifier"
            type="text"
            inputMode="text"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            required
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="Ex. 034 12 345 67 ou rado@etu.mg"
            className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:bg-white focus:border-slate-900 focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="auth-password"
            className="block text-sm font-semibold text-slate-800 mb-1.5"
          >
            Mot de passe
          </label>
          <div className="relative">
            <input
              id="auth-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              enterKeyHint="go"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Votre mot de passe"
              className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-slate-50 pl-3.5 pr-12 text-base text-slate-950 placeholder:text-slate-400 focus:bg-white focus:border-slate-900 focus:outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-pressed={showPassword}
              className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer"
              aria-label={
                showPassword
                  ? 'Masquer le mot de passe'
                  : 'Afficher le mot de passe'
              }
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {errorMsg && (
          <p role="alert" className="text-sm font-medium text-red-700">
            {errorMsg}
          </p>
        )}

        <div className="flex flex-col gap-2.5 pt-2">
          <button
            type="submit"
            disabled={loadingAction !== null}
            aria-busy={loadingAction === 'login'}
            className="w-full min-h-[52px] rounded-xl bg-amber-400 hover:bg-amber-500 active:scale-[0.98] text-slate-950 font-bold text-base flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-70 touch-manipulation"
          >
            {loadingAction === 'login' ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Connexion...</span>
              </>
            ) : (
              <span>Se connecter</span>
            )}
          </button>

          <button
            type="button"
            disabled={loadingAction !== null}
            onClick={() => handleSubmit('signup')}
            aria-busy={loadingAction === 'signup'}
            className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white hover:bg-slate-50 active:scale-[0.98] text-slate-900 font-semibold text-base flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-70 touch-manipulation"
          >
            {loadingAction === 'signup' ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Création du compte...</span>
              </>
            ) : (
              <span>Créer un compte</span>
            )}
          </button>
        </div>
      </form>

      {/* Option consultation sans compte */}
      <div className="mt-auto pt-6 flex flex-col items-center">
        <button
          type="button"
          onClick={() => onAuthenticate('guest')}
          className="min-h-[48px] px-4 text-sm font-semibold text-slate-700 underline underline-offset-4 hover:text-slate-950 cursor-pointer"
        >
          Continuer sans compte
        </button>
        <p className="text-xs text-slate-500 text-center mt-1">
          Pour consulter les lignes et horaires immédiatement
        </p>
      </div>
    </div>
  );
}
