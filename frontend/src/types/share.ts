// A link that gives read-only access to one private model card
export interface ShareLink {
    token: string;
    versionId: string;
    // Path of the shared view on this site. It carries the token, never the model name.
    path: string;
}
