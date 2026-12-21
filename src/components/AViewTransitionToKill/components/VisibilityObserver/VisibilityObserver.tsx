import {
  Fragment,
  useEffect,
  useEffectEvent,
  useRef,
  type FragmentInstance,
  type ReactNode,
} from 'react';

type VisibilityObserverProps = {
  children: ReactNode;
  onVisibilityChange: (entry: IntersectionObserverEntry) => void;
};

// adapted from https://allahabadi.dev/blogs/react/react-19-3-fragment-refs/#events
export default function VisibilityObserver({
  children,
  onVisibilityChange,
}: VisibilityObserverProps) {
  const fragmentRef = useRef<FragmentInstance>(null);

  const handleVisibilityChange = useEffectEvent((entry: IntersectionObserverEntry) => {
    onVisibilityChange(entry);
  });

  useEffect(() => {
    const fragmentInstance = fragmentRef.current;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        handleVisibilityChange(entry);
      }
    });

    fragmentInstance?.observeUsing(observer);

    return () => {
      fragmentInstance?.unobserveUsing(observer);
      observer.disconnect();
    };
  }, []);

  return <Fragment ref={fragmentRef}>{children}</Fragment>;
}
