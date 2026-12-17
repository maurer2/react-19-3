import { startTransition, Suspense, useState, ViewTransition } from 'react';
import { nanoid } from 'nanoid';

import CatName from '#components/CatName/CatName';
import { getCatName } from '#utils/catNames.functions';

type Cat = {
  id: string;
  namePromise: ReturnType<typeof getCatName>;
};

const css = String.raw;

export default function AViewTransitionToKill() {
  const [cats, setCats] = useState<Cat[]>([]);

  const handleAddClick = (): void => {
    const newCat: Cat = { id: nanoid(), namePromise: getCatName() };

    startTransition(() => {
      setCats((previousCats) => [...previousCats, newCat]);
    });
  };

  // const handleRemoveClick = (): void => {};

  return (
    <section>
      <style>
        {css`
          @scope {
            :scope {
            }

            ol {
              display: grid;
              padding: 0;
              grid-template-columns: repeat(auto-fill, minmax(5rem, 1fr));
              gap: 2rem;
            }

            li {
              aspect-ratio: 1;
              padding: 1rem;
              border: 1px solid currentColor;
              overflow: clip;
              white-space: nowrap;
              text-align: center;
              align-content: center;
              text-overflow: ellipsis;

              &.is-pending {
                transform: scale(1.25);
              }
            }
          }
        `}
      </style>
      <h2>View transition</h2>
      <button
        type="button"
        onClick={handleAddClick}
      >
        Add a random cat name
      </button>

      <ol aria-live="polite">
        {cats.map((cat) => (
          <ViewTransition
            key={cat.id}
            default="none"
          >
            {/* todo: enter, exit, update */}
            <Suspense fallback={<li className="is-pending">Loading</li>}>
              <li>
                <CatName namePromise={cat.namePromise} />
              </li>
            </Suspense>
          </ViewTransition>
        ))}
      </ol>
    </section>
  );
}
