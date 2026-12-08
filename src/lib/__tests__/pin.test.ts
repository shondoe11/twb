import { describe, it, expect } from 'vitest';
import { pinPath, pinShareText, describePin } from '../pin';

//* shared pin links: url shape & preview text = public contract once links out in chats

describe('pinPath', () => {
  it('builds /pin/<id> & url-encodes unsafe characters', () => {
    expect(pinPath('sheets-6cbbbd9f')).toBe('/pin/sheets-6cbbbd9f');
    expect(pinPath('a b/c')).toBe('/pin/a%20b%2Fc');
  });
});

describe('pinShareText', () => {
  it('names the venue', () => {
    expect(pinShareText({ name: 'Hougang Mall' })).toBe('Toilet with bidet at Hougang Mall');
  });
});

describe('describePin', () => {
  it('includes type tags & address', () => {
    expect(
      describePin({ name: 'Hougang Mall', address: '90 Hougang Ave 10, Singapore 538766', type: 'Male', types: ['Male', 'Female'] })
    ).toBe('Toilet with bidet at Hougang Mall (Male, Female) - 90 Hougang Ave 10, Singapore 538766. See remarks & get directions on TWB.');
  });

  it('falls back to the single type whn types arr is missing', () => {
    expect(describePin({ name: 'Hotel Mono', type: 'Hotel' })).toBe('Toilet with bidet at Hotel Mono (Hotel). See remarks & get directions on TWB.');
  });

  it('drops the Other tag, empty addresses & addresses that just repeat the name', () => {
    expect(describePin({ name: 'Mystery Loo', address: '  ', types: ['Other'] })).toBe('Toilet with bidet at Mystery Loo. See remarks & get directions on TWB.');
    expect(describePin({ name: 'Syed Cafe', address: 'syed cafe', types: ['Male'] })).toBe('Toilet with bidet at Syed Cafe (Male). See remarks & get directions on TWB.');
  });
});
