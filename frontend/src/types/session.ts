// The signed-in account, as the session endpoint returns it
export interface SessionUser {
    name: string;
    affiliation: string;
    email: string;
    // Shown in the avatar
    initials: string;
    // Listening points, shown in the top navigation
    listenerPoints: number;
}
