import { createServerFn } from '@tanstack/react-start';
import { randomCatName } from 'cat-names';

export const getCatName = createServerFn({ method: 'GET' }).handler(() => randomCatName());
