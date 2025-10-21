import { Agent } from '@mastra/core/agent';
export declare const adminAgent: Agent<"Admin Agent", {
    usersTool: import("@mastra/core/tools").Tool<import("zod").ZodObject<{
        cookies: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
        authToken: import("zod").ZodOptional<import("zod").ZodString>;
    }, "strip", import("zod").ZodTypeAny, {
        cookies?: Record<string, string> | undefined;
        authToken?: string | undefined;
    }, {
        cookies?: Record<string, string> | undefined;
        authToken?: string | undefined;
    }>, import("zod").ZodUnknown, any, any, any> & {
        inputSchema: import("zod").ZodObject<{
            cookies: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
            authToken: import("zod").ZodOptional<import("zod").ZodString>;
        }, "strip", import("zod").ZodTypeAny, {
            cookies?: Record<string, string> | undefined;
            authToken?: string | undefined;
        }, {
            cookies?: Record<string, string> | undefined;
            authToken?: string | undefined;
        }>;
        outputSchema: import("zod").ZodUnknown;
        execute: (context: any, options: import("@mastra/core").ToolInvocationOptions) => Promise<any>;
    };
    domainsTool: import("@mastra/core/tools").Tool<import("zod").ZodObject<{
        cookies: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
        authToken: import("zod").ZodOptional<import("zod").ZodString>;
    }, "strip", import("zod").ZodTypeAny, {
        cookies?: Record<string, string> | undefined;
        authToken?: string | undefined;
    }, {
        cookies?: Record<string, string> | undefined;
        authToken?: string | undefined;
    }>, import("zod").ZodUnknown, any, any, any> & {
        inputSchema: import("zod").ZodObject<{
            cookies: import("zod").ZodOptional<import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>>;
            authToken: import("zod").ZodOptional<import("zod").ZodString>;
        }, "strip", import("zod").ZodTypeAny, {
            cookies?: Record<string, string> | undefined;
            authToken?: string | undefined;
        }, {
            cookies?: Record<string, string> | undefined;
            authToken?: string | undefined;
        }>;
        outputSchema: import("zod").ZodUnknown;
        execute: (context: any, options: import("@mastra/core").ToolInvocationOptions) => Promise<any>;
    };
    aiTool: import("@mastra/core/tools").Tool<import("zod").ZodObject<{
        apiUrl: import("zod").ZodOptional<import("zod").ZodString>;
        token: import("zod").ZodOptional<import("zod").ZodString>;
        prompt: import("zod").ZodOptional<import("zod").ZodString>;
        messages: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
            role: import("zod").ZodString;
            content: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            role: string;
            content: string;
        }, {
            role: string;
            content: string;
        }>, "many">>;
        jsonFilePath: import("zod").ZodOptional<import("zod").ZodString>;
        jsonContent: import("zod").ZodOptional<import("zod").ZodString>;
        model: import("zod").ZodOptional<import("zod").ZodString>;
        temperature: import("zod").ZodOptional<import("zod").ZodNumber>;
        n: import("zod").ZodOptional<import("zod").ZodNumber>;
        entityType: import("zod").ZodOptional<import("zod").ZodEnum<["users", "domains"]>>;
        entityData: import("zod").ZodOptional<import("zod").ZodUnknown>;
        originalQuery: import("zod").ZodOptional<import("zod").ZodString>;
    }, "strip", import("zod").ZodTypeAny, {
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
    }>, import("zod").ZodUnknown, any, any, any> & {
        inputSchema: import("zod").ZodObject<{
            apiUrl: import("zod").ZodOptional<import("zod").ZodString>;
            token: import("zod").ZodOptional<import("zod").ZodString>;
            prompt: import("zod").ZodOptional<import("zod").ZodString>;
            messages: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodObject<{
                role: import("zod").ZodString;
                content: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                role: string;
                content: string;
            }, {
                role: string;
                content: string;
            }>, "many">>;
            jsonFilePath: import("zod").ZodOptional<import("zod").ZodString>;
            jsonContent: import("zod").ZodOptional<import("zod").ZodString>;
            model: import("zod").ZodOptional<import("zod").ZodString>;
            temperature: import("zod").ZodOptional<import("zod").ZodNumber>;
            n: import("zod").ZodOptional<import("zod").ZodNumber>;
            entityType: import("zod").ZodOptional<import("zod").ZodEnum<["users", "domains"]>>;
            entityData: import("zod").ZodOptional<import("zod").ZodUnknown>;
            originalQuery: import("zod").ZodOptional<import("zod").ZodString>;
        }, "strip", import("zod").ZodTypeAny, {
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
        outputSchema: import("zod").ZodUnknown;
        execute: (context: any, options: import("@mastra/core").ToolInvocationOptions) => Promise<any>;
    };
}, Record<string, import("@mastra/core").Metric>>;
//# sourceMappingURL=index.d.ts.map