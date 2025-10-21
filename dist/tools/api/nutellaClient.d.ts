type RemoteFileMetadata = {
    date?: string;
    contentLength?: string;
};
export declare class NutellaClient {
    private axiosInstance;
    private apiHost;
    /**
     * Create a NutellaClient.
     * - If `authToken` is provided it will be sent as `Authorization: Basic <token>`.
     * - Otherwise cookies (if any) will be sent in the Cookie header.
     */
    constructor(apiHost: string, authToken?: string, cookies?: Record<string, string>);
    getUsers(): Promise<any>;
    getDomains(): Promise<any>;
    downloadFile(url: string, destPath: string): Promise<void>;
    fetchRemoteFileMetadata(url: string): Promise<RemoteFileMetadata>;
    addReasoningLog(reasoningData: Record<string, any>): Promise<any>;
}
export {};
//# sourceMappingURL=nutellaClient.d.ts.map