export class AuthResponse {
    token!: string;
    exp!: number;
    nameid!: string;
    name!: string;
    role!: string | string[];
    nbf!: number;
    iat!: number;
    permissions!: string[];
    // Profile this login uses ("Coach" or "Client"), null when the user has no choice.
    profile?: string | null;
    // Profiles a coach can choose at login (["Coach", "Client"]), empty for everyone else.
    profiles?: string[] | null;
}
