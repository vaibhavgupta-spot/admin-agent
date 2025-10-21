import { z } from 'zod';
declare const adminWorkflow: import("@mastra/core/workflows").Workflow<import("@mastra/core").DefaultEngineType, import("@mastra/core").Step<string, any, any, any, any, import("@mastra/core").DefaultEngineType>[], "admin-workflow", z.ZodObject<{
    query: z.ZodString;
    authToken: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    query: string;
    authToken?: string | undefined;
}, {
    query: string;
    authToken?: string | undefined;
}>, z.ZodObject<{
    answer: z.ZodString;
}, "strip", z.ZodTypeAny, {
    answer: string;
}, {
    answer: string;
}>, z.ZodObject<{
    answer: z.ZodString;
}, "strip", z.ZodTypeAny, {
    answer: string;
}, {
    answer: string;
}>>;
export { adminWorkflow };
//# sourceMappingURL=index.d.ts.map