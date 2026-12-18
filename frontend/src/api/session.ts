// Fake session endpoints backed by src/mocks/session.json.
// The preview has no accounts: the forms send nothing, and every sign-in opens the demo
// account. Swapping them for real HTTP calls later only changes this file.
import mock from 'src/mocks/session.json';
import type { SessionUser } from 'src/types/session';
import { respond } from './respond';

// POST /session
export function openSession(): Promise<SessionUser> {
    return respond(mock.user);
}

// DELETE /session
export function closeSession(): Promise<null> {
    return respond(null);
}
