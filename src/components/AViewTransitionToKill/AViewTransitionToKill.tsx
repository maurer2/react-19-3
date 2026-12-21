import { useState, useTransition, ViewTransition } from 'react';
import { nanoid } from 'nanoid';

import { getCatName } from '#utils/catNames.functions';

import CatSlide from './components/CatSlide/CatSlide';
import VisibilityObserver from './components/VisibilityObserver/VisibilityObserver';

type Cat = {
  id: string;
  name: Awaited<ReturnType<typeof getCatName>>;
};

const css = String.raw;

export default function AViewTransitionToKill() {
  const [cats, setCats] = useState<Cat[]>([]);
  const [isPending, startTransition] = useTransition();

  const handleNextClick = (): void => {
    if (isPending) {
      return;
    }

    startTransition(async () => {
      const newCat = { id: nanoid(), name: await getCatName() } satisfies Cat;

      // https://react.dev/reference/react/useTransition#react-doesnt-treat-my-state-update-after-await-as-a-transition
      startTransition(() => {
        setCats((previousCats) => [...previousCats, newCat]);
      });
    });
  };

  // oxlint-disable-next-line unicorn/consistent-function-scoping
  const handleVisibilityChange = ({ isIntersecting, target }: IntersectionObserverEntry): void => {
    if (target instanceof HTMLElement && target.dataset.label) {
      console.log(`${target.dataset.label} is ${isIntersecting ? 'VISIBLE' : 'HIDDEN'}`);
    }
  };

  // const handleRemoveClick = (): void => {};

  const currentCat = cats.at(-1);

  return (
    <section>
      <style
        href="cat-view-transitions"
        precedence="default"
      >
        {css`
          @media (prefers-reduced-motion: no-preference) {
            ::view-transition-group(.slide-forward),
            ::view-transition-old(.slide-forward),
            ::view-transition-new(.slide-forward) {
              animation-duration: 1s;
              animation-fill-mode: both;
            }

            ::view-transition-old(.slide-forward) {
              z-index: 1;
              animation-name: fadeOutLeft;
            }

            ::view-transition-new(.slide-forward) {
              animation-name: fadeInRight;
            }
          }

          /* animate.css - fadeOutLeft */
          @keyframes fadeOutLeft {
            from {
              opacity: 1;
            }
            to {
              opacity: 0;
              translate: -100%;
            }
          }

          /* animate.css - fadeInRight */
          @keyframes fadeInRight {
            from {
              opacity: 0;
              translate: 100%;
            }
            to {
              opacity: 1;
              translate: 0;
            }
          }
        `}
      </style>
      <style>
        {css`
          @scope {
            :scope {
            }

            button {
              cursor: pointer;

              &[aria-disabled='true'] {
                cursor: not-allowed;
                opacity: 0.75;
              }
            }

            ol {
              display: grid;
              padding: 0;
              grid-template-columns: repeat(auto-fill, minmax(5rem, 1fr));
              gap: 2rem;
            }

            li {
              aspect-ratio: 32/9;
              padding: 1rem;
              border: 1px solid currentColor;
              overflow: clip;
              white-space: nowrap;
              text-align: center;
              align-content: center;
              text-overflow: ellipsis;
            }
          }
        `}
      </style>
      <h2>View transition</h2>
      <button
        type="button"
        aria-disabled={isPending}
        onClick={handleNextClick}
      >
        Show next cat
      </button>

      <ol
        aria-live="polite"
        aria-busy={isPending}
      >
        <VisibilityObserver onVisibilityChange={handleVisibilityChange}>
          {currentCat ? (
            <ViewTransition
              key={currentCat.id}
              default="none"
              enter="slide-forward"
              exit="slide-forward"
            >
              <CatSlide name={currentCat.name} />
            </ViewTransition>
          ) : null}
        </VisibilityObserver>
      </ol>
    </section>
  );
}
