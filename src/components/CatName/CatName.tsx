import { use } from 'react';

type CatNameProps = {
  namePromise: Promise<string>;
};

export default function CatName({ namePromise }: CatNameProps) {
  return use(namePromise);
}
