import { describe, expect, it } from 'vitest';
import type { MoodColors, PaletteName } from './color.types';
import { moodColors } from './mood-colors.utils';
import { palettes } from './palette.data';

const ROLE_ORDER: readonly (keyof MoodColors)[] = [
  'brand',
  'deep',
  'tint',
  'soft',
  'sky',
  'page',
  'pageDeep',
  'ink',
  'mute',
];

const prototype: Record<PaletteName, Record<string, string>> = {
  tidePool: {
    '0': 'BAC7C9 6C8284 F5F7F7 E5EAEB E8ECED E4EBF1 BED7DA 162122 75878A',
    '0.033': 'B3C8CC 638689 F5F7F8 E4EBEC E5EBEE E3EBF1 B9D7DA 162122 75878A',
    '0.5': '8ED0DB 3F959D F2F8FA DDEFF3 D8EBF3 DAE9F4 9FD8DE 162122 75878A',
    '1': '72D9E8 299DA8 F0F9FC D9F2F7 CEEBF8 D4E8F7 8CDAE3 162122 75878A',
  },
  thirtyPlants: {
    '0': 'BAC9C0 6C8473 F5F7F6 E5EBE8 E8EDEB E4F1ED BEDAC7 16221A 758A7D',
    '0.033': 'B3CBBC 63896F F5F8F6 E4ECE7 E5EEEA E3F1EC B9DAC4 16221A 758A7D',
    '0.5': '90D9AB 419B5D F2FAF6 DEF3E6 D8F3E6 DBF4EB A1DDB5 16221A 758A7D',
    '1': '75E69E 2CA552 F1FBF5 D9F7E6 CFF7E4 D5F6EB 8EE1AA 16221A 758A7D',
  },
  calmBlue: {
    '0': 'BAC0C9 8F97A3 F5F6F7 E5E7EB E8E9ED E4E5F1 BEC9DA 161A22 757D8A',
    '0.033': 'B3BCCB 8794A8 F5F5F8 E4E7EC E5E7EE E3E4F1 B9C6DA 161A22 757D8A',
    '0.5': '8FABDA 6087BE F2F5FA DDE4F3 D8DDF3 DBDCF4 A0B9DD 161A22 757D8A',
    '1': '749EE7 447ECF F1F4FC D9E3F7 CED7F8 D5D7F6 8DAFE2 161A22 757D8A',
  },
  goldenFerment: {
    '0': 'C9C2BA 9C9086 F7F6F5 EBE8E5 EDEBE8 F1EEE4 DACBBE 221C16 8A8075',
    '0.033': 'CCBFB3 A28E7D F8F6F5 ECE8E4 EEEBE5 F1EEE3 DAC8B9 221C16 8A8075',
    '0.5': 'DCB58D BD8252 FAF7F2 F3E9DD F4EAD7 F5EFDA DFBD9E 221C16 8A8075',
    '1': 'EBAD70 D17A33 FCF7F0 F8EAD8 F9EACD F7F0D4 E5B58A 221C16 8A8075',
  },
  berryViolet: {
    '0': 'C1BAC9 978FA3 F6F5F7 E8E5EB EBE8ED EEE4F1 CABEDA 1C1622 7F758A',
    '0.033': 'BEB3CB 9487A8 F6F5F8 E8E4EC EBE5EE EEE3F1 C7B9DA 1C1622 7F758A',
    '0.5': 'B290D9 8761BD F6F2FA E8DEF3 E9D8F3 EEDBF4 BBA1DD 1C1622 7F758A',
    '1': 'AA75E6 7E46CD F6F1FB E9D9F7 E8CFF7 EED5F6 B28EE1 1C1622 7F758A',
  },
  coral: {
    '0': 'C9BBBA A38F8F F7F5F5 EBE6E5 EDE9E8 F1E8E4 DABEBF 221616 8A7675',
    '0.033': 'CCB3B3 A88687 F8F5F5 ECE4E4 EEE7E5 F1E7E3 DAB9B9 221616 8A7675',
    '0.5': 'DC8E8D C15D60 FAF3F2 F3DEDD F4DCD7 F5E2DA DF9E9F 221616 8A7675',
    '1': 'EB7270 D43F44 FCF1F0 F8DAD8 F9D5CD F7DFD4 E58A8C 221616 8A7675',
  },
};

const cases = (Object.keys(prototype) as PaletteName[]).flatMap((name) =>
  Object.entries(prototype[name]).map(([progress, hexes]) => ({ name, progress, hexes })),
);

describe('moodColors', () => {
  it.each(cases)('matches the prototype for $name at progress $progress', (entry) => {
    const hexes = entry.hexes.split(' ');
    const expected = Object.fromEntries(
      ROLE_ORDER.map((role, index) => [role, `#${hexes[index]}`]),
    );
    expect(moodColors(palettes[entry.name], Number(entry.progress))).toEqual(expected);
  });
});
