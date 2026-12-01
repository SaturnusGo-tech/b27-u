import {z} from "zod";

import {sanitizeExternalHref} from "@/shared/security/url/safe-url";

export const workspaceUrlSchema = z.string().refine((value) => sanitizeExternalHref(value) !== null);
