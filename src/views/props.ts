import type { z } from 'zod';
import type { homeSchema, postSchema } from '../schemas';

export const homeProps = ({ data }: { data: z.infer<typeof homeSchema> }) => data;

export const postProps = ({ data, html }: { data: z.infer<typeof postSchema>; html: string }) => ({
  ...data,
  html,
});
