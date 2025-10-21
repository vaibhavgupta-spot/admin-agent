import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
export declare const mastra: Mastra<{
    adminAgent: import("@mastra/core/agent").Agent<"Admin Agent", {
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
}, Record<string, import("@mastra/core/workflows/legacy").LegacyWorkflow<import("@mastra/core/workflows/legacy").LegacyStep<string, any, any, import("@mastra/core/workflows/legacy").StepExecutionContext<any, import("@mastra/core/workflows/legacy").WorkflowContext<any, import("@mastra/core/workflows/legacy").LegacyStep<string, any, any, any>[], Record<string, any>>>>[], string, any, any>>, {
    adminWorkflow: import("@mastra/core/workflows").Workflow<import("@mastra/core").DefaultEngineType, import("@mastra/core").Step<string, any, any, any, any, import("@mastra/core").DefaultEngineType>[], "admin-workflow", import("zod").ZodObject<{
        query: import("zod").ZodString;
        authToken: import("zod").ZodOptional<import("zod").ZodString>;
    }, "strip", import("zod").ZodTypeAny, {
        query: string;
        authToken?: string | undefined;
    }, {
        query: string;
        authToken?: string | undefined;
    }>, import("zod").ZodObject<{
        answer: import("zod").ZodString;
    }, "strip", import("zod").ZodTypeAny, {
        answer: string;
    }, {
        answer: string;
    }>, import("zod").ZodObject<{
        answer: import("zod").ZodString;
    }, "strip", import("zod").ZodTypeAny, {
        answer: string;
    }, {
        answer: string;
    }>>;
}, Record<string, import("@mastra/core/vector").MastraVector<import("@mastra/core/vector/filter").VectorFilter>>, Record<string, import("@mastra/core/tts").MastraTTS>, PinoLogger, Record<string, import("@mastra/core/mcp").MCPServerBase>, Record<string, import("@mastra/core/scores").MastraScorer<any, any, any, any>>>;
//# sourceMappingURL=index.d.ts.map