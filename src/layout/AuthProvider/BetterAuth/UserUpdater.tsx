'use client';

import { Alert, Button, cssVar, Flexbox } from '@lobehub/ui';
import { memo, type PropsWithChildren, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { DEFAULT_PREFERENCE } from '@/const/user';
import { signIn, useSession } from '@/libs/better-auth/auth-client';
import { useAppPainted } from '@/spa/atoms/app';
import { removeStaticLoadingScreen } from '@/spa/loadingScreen';
import { useUserStore } from '@/store/user';
import { readUserDisplaySnapshot, userFromDisplaySnapshot } from '@/store/user/displaySnapshot';
import { type LobeUser } from '@/types/user';

/**
- Sync Better-Auth session state to Zustand store
 */
const UserUpdater = memo(({ children }: PropsWithChildren) => {
  const { data: session, isPending, isRefetching, error, refetch } = useSession();
  const { t } = useTranslation(['auth', 'common']);
  const [retryAttempt, setRetryAttempt] = useState(0);
  const [recoveryVisible, setRecoveryVisible] = useState(false);
  const [isSigningInAnonymously, setIsSigningInAnonymously] = useState(false);
  const anonymousAttemptedRef = useRef(false);
  const appPainted = useAppPainted();
  /** Background session failures must not block an identity that already resolved. */
  const isInitialIdentityUnresolved = !useUserStore((state) => state.isLoaded);
  const status = error?.status;
  const retryable = !!error && (!status || status >= 500 || status === 408 || status === 429);
  const failed =
    isInitialIdentityUnresolved && !!error && status !== 401 && (!retryable || retryAttempt >= 3);
  /** A confirmed sign-out still needs a painted destination after recovery removed the splash. */
  const showRecovery =
    failed ||
    (recoveryVisible && ((!!error && status !== 401) || isPending || isRefetching || !appPainted));

  useLayoutEffect(() => {
    if (showRecovery) {
      setRecoveryVisible(true);
      /** Reveal recovery without claiming the application underneath has painted. */
      removeStaticLoadingScreen();
    } else {
      setRecoveryVisible(false);
    }
  }, [showRecovery]);

  const betterAuthUser = session?.user;

  /** Automatically create an anonymous guest session when no active session exists. */
  useEffect(() => {
    if (isPending || isRefetching || isSigningInAnonymously) return;
    if (error && error.status !== 401) return;
    if (betterAuthUser) return;
    if (anonymousAttemptedRef.current) return;

    anonymousAttemptedRef.current = true;
    setIsSigningInAnonymously(true);

    void signIn.anonymous().finally(() => {
      setIsSigningInAnonymously(false);
      void refetch();
    });
  }, [betterAuthUser, error, isPending, isRefetching, isSigningInAnonymously, refetch]);

  /** A failed session check is not evidence of sign-out. Retry transient failures. */
  useEffect(() => {
    if (isPending || isRefetching) return;
    if (!error) {
      setRetryAttempt(0);
      return;
    }
    if (!retryable || retryAttempt >= 3) return;

    const delay = 1000 * 2 ** retryAttempt;
    const timer = setTimeout(() => {
      setRetryAttempt((attempt) => attempt + 1);
      void refetch();
    }, delay);
    return () => clearTimeout(timer);
  }, [error, isPending, isRefetching, refetch, retryable, retryAttempt]);

  useLayoutEffect(() => {
    if (isPending || isRefetching || isSigningInAnonymously || (error && error.status !== 401)) {
      return;
    }

    if (betterAuthUser && !error) {
      useUserStore.setState((state) => {
        const baseUser = state.user?.id === betterAuthUser.id ? state.user : undefined;
        /** Restore display-only data after the session has identified its owner. */
        const snapshot = baseUser ? undefined : readUserDisplaySnapshot(betterAuthUser.id);
        return {
          isLoaded: true,
          isSignedIn: true,
          preference: baseUser ? state.preference : (snapshot?.preference ?? DEFAULT_PREFERENCE),
          ...(snapshot?.settings && { settings: snapshot.settings }),
          user: userFromDisplaySnapshot(snapshot, {
            ...baseUser,
            // Preserve avatar from settings, don't override with auth provider value
            avatar: baseUser?.avatar ?? snapshot?.avatar ?? '',
            email: betterAuthUser.email,
            fullName: betterAuthUser.name,
            id: betterAuthUser.id,
            username: betterAuthUser.username,
          } as LobeUser),
        };
      });
      return;
    }

    // Clear user data when session becomes unavailable
    useUserStore.setState({
      isLoaded: true,
      isSignedIn: false,
      preference: DEFAULT_PREFERENCE,
      user: undefined,
    });
  }, [betterAuthUser, error, isPending, isRefetching, isSigningInAnonymously]);

  /** Keep auth unresolved on transport failures; show recovery instead of a guest page. */
  return (
    <>
      <div inert={showRecovery} style={{ display: 'contents' }}>
        {children}
      </div>
      {showRecovery && (
        <Flexbox
          align="center"
          gap={16}
          justify="center"
          style={{
            background: cssVar.colorBgLayout,
            inset: 0,
            padding: 24,
            position: 'fixed',
            zIndex: 100000,
          }}
        >
          <Alert
            showIcon
            description={t('auth:session.checkFailed.description')}
            title={t('auth:session.checkFailed.title')}
            type="error"
          />
          <Button
            loading={isPending || isRefetching || (!failed && recoveryVisible)}
            onClick={() => {
              setRetryAttempt(0);
              void refetch();
            }}
          >
            {t('common:retry')}
          </Button>
        </Flexbox>
      )}
    </>
  );
});

export default UserUpdater;
