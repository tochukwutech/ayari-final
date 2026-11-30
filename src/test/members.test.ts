import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { applicationSchema, profileSchema, safeMemberDestination } from '@/lib/member-schemas';

describe('member access and applications', () => {
  it('falls back to the account for the removed arcade destination', () => expect(safeMemberDestination('/arcade')).toBe('/account'));
  it('falls back to the account for the inactive vendor directory', () => expect(safeMemberDestination('/vendors')).toBe('/account'));
  it('rejects external sign-in destinations', () => expect(safeMemberDestination('https://example.com')).toBe('/account'));
  it('accepts member display names', () => expect(profileSchema.parse({ display_name: 'Ada' }).display_name).toBe('Ada'));
  it('rejects incomplete vendor applications', () => expect(applicationSchema.safeParse({ business_name: 'Studio', contact_email: 'invalid', category: 'Fashion', description: 'Short' }).success).toBe(false));
  it('accepts complete vendor applications', () => expect(applicationSchema.safeParse({ business_name: 'Studio', contact_email: 'studio@example.com', category: 'Fashion', description: 'Independent handmade clothing and accessories.' }).success).toBe(true));
});
describe('arcade chess', () => {
  it('enforces alternating turns', () => { const game = new Chess(); game.move('e4'); expect(game.turn()).toBe('b'); expect(game.moves({ square: 'e4' })).toEqual([]); });
  it('detects a winning game', () => { const game = new Chess(); ['f3', 'e5', 'g4', 'Qh4#'].forEach(m => game.move(m)); expect(game.isCheckmate()).toBe(true); });
});
