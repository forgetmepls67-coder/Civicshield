import { createContext, useCallback, useContext, useEffect, useState } from 'react';

type LocationState = {
  path: string;
  anchor: string;
};

const RouterContext = createContext<{ path: string; navigate: (to: string) => void }>({
  path: '/',
  navigate: () => {},
});

function readLocation(): LocationState {
  const { pathname, hash } = window.location;
  let path = pathname;
  if (path.length > 1 && path.endsWith('/')) {
    path = path.slice(0, -1);
  }
  // Legacy support for old hash-style bookmarks: /#/rights/consumer-rights#topic
  if ((path === '/' || path === '') && hash.startsWith('#/')) {
    const legacy = hash.slice(1);
    const anchorIndex = legacy.indexOf('#');
    if (anchorIndex === -1) {
      return { path: legacy, anchor: '' };
    }
    return { path: legacy.slice(0, anchorIndex), anchor: legacy.slice(anchorIndex + 1) };
  }
  return { path: path || '/', anchor: hash.replace(/^#/, '') };
}

function splitTarget(to: string): LocationState {
  const anchorIndex = to.indexOf('#');
  if (anchorIndex === -1) {
    return { path: to, anchor: '' };
  }
  return { path: to.slice(0, anchorIndex), anchor: to.slice(anchorIndex + 1) };
}

function scrollToTarget(state: LocationState, attempt = 0) {
  if (state.anchor) {
    const el = document.getElementById(state.anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    // Element may not be rendered yet right after a page switch — retry briefly.
    if (attempt < 5) {
      window.setTimeout(() => scrollToTarget(state, attempt + 1), 100);
      return;
    }
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useState<LocationState>(readLocation);

  useEffect(() => {
    const onPopState = () => {
      setLocation(readLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    scrollToTarget(location);
  }, [location]);

  const navigate = useCallback((to: string) => {
    const target = splitTarget(to);
    const current = readLocation();

    if (current.path === target.path && current.anchor === target.anchor) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const url = target.path + (target.anchor ? `#${target.anchor}` : '');
    if (current.path === target.path) {
      // Same page, different anchor (e.g. between search results): no history entry needed.
      window.history.replaceState(null, '', url);
    } else {
      window.history.pushState(null, '', url);
    }
    setLocation(target);
  }, []);

  return (
    <RouterContext.Provider value={{ path: location.path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function Link({
  to,
  className,
  children,
  onClick,
}: {
  to: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const { navigate } = useRouter();
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        // Let modified clicks (new tab, etc.) behave natively.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        onClick?.();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}
