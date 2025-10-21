import { z } from 'zod';
export declare const usersTool: import("@mastra/core/tools").Tool<z.ZodObject<{
    cookies: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    authToken: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    cookies?: Record<string, string> | undefined;
    authToken?: string | undefined;
}, {
    cookies?: Record<string, string> | undefined;
    authToken?: string | undefined;
}>, z.ZodUnknown, any, any, any> & {
    inputSchema: z.ZodObject<{
        cookies: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        authToken: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        cookies?: Record<string, string> | undefined;
        authToken?: string | undefined;
    }, {
        cookies?: Record<string, string> | undefined;
        authToken?: string | undefined;
    }>;
    outputSchema: z.ZodUnknown;
    execute: (context: any, options: import("@mastra/core").ToolInvocationOptions) => Promise<any>;
};
export declare const domainsTool: import("@mastra/core/tools").Tool<z.ZodObject<{
    cookies: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    authToken: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    cookies?: Record<string, string> | undefined;
    authToken?: string | undefined;
}, {
    cookies?: Record<string, string> | undefined;
    authToken?: string | undefined;
}>, z.ZodUnknown, any, any, any> & {
    inputSchema: z.ZodObject<{
        cookies: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        authToken: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        cookies?: Record<string, string> | undefined;
        authToken?: string | undefined;
    }, {
        cookies?: Record<string, string> | undefined;
        authToken?: string | undefined;
    }>;
    outputSchema: z.ZodUnknown;
    execute: (context: any, options: import("@mastra/core").ToolInvocationOptions) => Promise<any>;
};
export declare const aiTool: import("@mastra/core/tools").Tool<z.ZodObject<{
    apiUrl: z.ZodOptional<z.ZodString>;
    token: z.ZodOptional<z.ZodString>;
    prompt: z.ZodOptional<z.ZodString>;
    messages: z.ZodOptional<z.ZodArray<z.ZodObject<{
        role: z.ZodString;
        content: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        role: string;
        content: string;
    }, {
        role: string;
        content: string;
    }>, "many">>;
    jsonFilePath: z.ZodOptional<z.ZodString>;
    jsonContent: z.ZodOptional<z.ZodString>;
    model: z.ZodOptional<z.ZodString>;
    temperature: z.ZodOptional<z.ZodNumber>;
    n: z.ZodOptional<z.ZodNumber>;
    entityType: z.ZodOptional<z.ZodEnum<["users", "domains"]>>;
    entityData: z.ZodOptional<z.ZodUnknown>;
    originalQuery: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    temperature?: number | undefined;
    n?: number | undefined;
    model?: string | undefined;
    token?: string | undefined;
    apiUrl?: string | undefined;
    prompt?: string | undefined;
    messages?: {
        role: string;
        content: string;
    }[] | undefined;
    jsonFilePath?: string | undefined;
    jsonContent?: string | undefined;
    entityType?: "users" | "domains" | undefined;
    entityData?: unknown;
    originalQuery?: string | undefined;
}, {
    temperature?: number | undefined;
    n?: number | undefined;
    model?: string | undefined;
    token?: string | undefined;
    apiUrl?: string | undefined;
    prompt?: string | undefined;
    messages?: {
        role: string;
        content: string;
    }[] | undefined;
    jsonFilePath?: string | undefined;
    jsonContent?: string | undefined;
    entityType?: "users" | "domains" | undefined;
    entityData?: unknown;
    originalQuery?: string | undefined;
}>, z.ZodUnknown, any, any, any> & {
    inputSchema: z.ZodObject<{
        apiUrl: z.ZodOptional<z.ZodString>;
        token: z.ZodOptional<z.ZodString>;
        prompt: z.ZodOptional<z.ZodString>;
        messages: z.ZodOptional<z.ZodArray<z.ZodObject<{
            role: z.ZodString;
            content: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            role: string;
            content: string;
        }, {
            role: string;
            content: string;
        }>, "many">>;
        jsonFilePath: z.ZodOptional<z.ZodString>;
        jsonContent: z.ZodOptional<z.ZodString>;
        model: z.ZodOptional<z.ZodString>;
        temperature: z.ZodOptional<z.ZodNumber>;
        n: z.ZodOptional<z.ZodNumber>;
        entityType: z.ZodOptional<z.ZodEnum<["users", "domains"]>>;
        entityData: z.ZodOptional<z.ZodUnknown>;
        originalQuery: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        temperature?: number | undefined;
        n?: number | undefined;
        model?: string | undefined;
        token?: string | undefined;
        apiUrl?: string | undefined;
        prompt?: string | undefined;
        messages?: {
            role: string;
            content: string;
        }[] | undefined;
        jsonFilePath?: string | undefined;
        jsonContent?: string | undefined;
        entityType?: "users" | "domains" | undefined;
        entityData?: unknown;
        originalQuery?: string | undefined;
    }, {
        temperature?: number | undefined;
        n?: number | undefined;
        model?: string | undefined;
        token?: string | undefined;
        apiUrl?: string | undefined;
        prompt?: string | undefined;
        messages?: {
            role: string;
            content: string;
        }[] | undefined;
        jsonFilePath?: string | undefined;
        jsonContent?: string | undefined;
        entityType?: "users" | "domains" | undefined;
        entityData?: unknown;
        originalQuery?: string | undefined;
    }>;
    outputSchema: z.ZodUnknown;
    execute: (context: any, options: import("@mastra/core").ToolInvocationOptions) => Promise<any>;
};
//# sourceMappingURL=index.d.ts.map