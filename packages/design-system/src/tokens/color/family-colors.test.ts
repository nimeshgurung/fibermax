import { describe, expect, it } from 'vitest';
import type { PaletteName } from './color.types';
import { contrastMinimum, contrastRatio } from './contrast.utils';
import { dayDiscColors, familyColor, familyColors } from './family-colors.utils';
import { palettes } from './palette.data';

type PrototypeFamilies = {
  chips: string;
  emptyMicrobes: string;
  emptyOutlines: string;
  fullMicrobes: string;
  fullOutlines: string;
  nonPlant: string;
  dayDiscs: string;
};

const prototype: Record<PaletteName, PrototypeFamilies> = {
  tidePool: {
    chips: '299CAE 34B794 327AC2 62C680 D36655 CBA834 985BCC 306A83',
    emptyMicrobes: '659CA4 75A99B 7994AE 9DBDA7 C5A5A0 B2A680 AF9BBF 5C7C89',
    emptyOutlines: '2B4145 2F4942 303E4C 3C5644 5C3F3A 4F4832 4A3A57 283439',
    fullMicrobes: '16D5F3 34EAB9 3894EF 76E497 F48371 F0C842 B26FEC 2592C0',
    fullOutlines: '0B5965 106850 0E3E6E 1D7537 852111 725B0F 4C177B 133C4D',
    nonPlant: '889496 B9BFC0 6E7A7C',
    dayDiscs: 'CDD4D6 A9D2D8 93D4DE 7FD6E4 6BDAEB',
  },
  thirtyPlants: {
    chips: '2BB65E 3D8F29 33A494 D0C139 D25E41 C27A32 C1489D 9465C2',
    emptyMicrobes: '6BA882 65915A 6AA098 B7B285 BB958B AE9479 B28AA6 B3A5C0',
    emptyOutlines: '2C4736 2B3C27 2D4340 524F33 553B35 4C3E30 4F3647 4B3F57',
    fullMicrobes: '20F36E 3CD416 27E2C9 F5E447 F67251 EF9438 E458BA B382E3',
    fullOutlines: '0B692D 1C550D 115E54 786D0D 7C230D 6E3E0E 6D1753 4B2075',
    nonPlant: '88968D B9C0BC 6E7C73',
    dayDiscs: 'CDD6D0 A9D8BA 93DEAE 7FE4A4 6BEB9A',
  },
  calmBlue: {
    chips: '306ACF 2E98B2 33A489 635BCC 945FC9 215E8C 6279C6 48B76D',
    emptyMicrobes: '7E92B4 6D9BA7 6AA093 B0AECB B3A3C2 53748D C8CCDA 86AC93',
    emptyOutlines: '313C4F 2D4247 2D433D 42405F 4B3D59 24313A 484F67 364B3D',
    fullMicrobes: '3D81F5 25C6EE 27E2B7 918AEF B37BEA 0B7ED5 B2C1F0 59D984',
    fullOutlines: '0C3274 0D5566 115E4C 201986 4B1A7C 093455 223B8D 1C6534',
    nonPlant: '888D96 B9BCC0 6E737C',
    dayDiscs: 'CDD0D6 A9BAD8 93AEDE 7FA4E4 6B9AEB',
  },
  goldenFerment: {
    chips: 'D08539 CDAB3D CF5B30 CD5050 D0A058 68892E 804F33 C9745F',
    emptyMicrobes: 'B79E85 B6AB86 B48D7E BD9494 D0C5B3 7C8E5D 886D5E CAB4AF',
    emptyOutlines: '524233 514A34 4F3931 563838 635540 343A28 382E28 5E4640',
    fullMicrobes: 'F59E47 F1CA4B F56E3D EF6262 F3CC90 8CCA21 BB5F2A ECA08D',
    fullOutlines: '78420D 755E0F 74280C 7A1313 8D5D16 3A5111 4C2915 83301C',
    nonPlant: '968F88 C0BDB9 7C756E',
    dayDiscs: 'D6D1CD D8C1A9 DEB893 E4B17F EBAB6B',
  },
  berryViolet: {
    chips: '8A49D4 3D41CD 58A0D0 CD50C9 CB4892 AA5BCC 49259D CC5B72',
    emptyMicrobes: 'A792BF 8688B6 9AB1C0 BD94BB B98EA6 D5C7DB 6E5B9A C7A8AE',
    emptyOutlines: '463657 343551 3A4C58 563855 533647 5F4669 2F2740 5C3E44',
    fullMicrobes: 'A35AF6 4B51F1 6BBBEF EF62EA EE59AD DFAEF4 4E0CE9 EE8197',
    fullOutlines: '430D80 0F1375 14547E 7A1377 77134B 701B94 230A5D 82182D',
    nonPlant: '8E8896 BCB9C0 756E7C',
    dayDiscs: 'D1CDD6 BFA9D8 B693DE AE7FE4 A76BEB',
  },
  coral: {
    chips: 'D24341 D39055 A52738 CCBB5B D06658 CD507C CDA250 B04583',
    emptyMicrobes: 'BB8C8B CDBCAC A15E67 CFCBB4 DCC9C6 BD94A2 BDAE94 A78097',
    emptyOutlines: '553535 614E3E 42292C 625D41 6A4A45 563842 564B38 483440',
    fullMicrobes: 'F65351 F5B984 F20D2B F1E393 F6B5AC EF6293 EFBD62 D7509F',
    fullOutlines: '7C0F0D 8C4B12 610A16 897919 982718 7A1337 7A5613 611B44',
    nonPlant: '968888 C0B9B9 7C6E6E',
    dayDiscs: 'D6CDCD D8AAA9 DE9493 E4807F EB6D6B',
  },
};

const DAY_RATIOS = [0, 0.25, 0.5, 0.75, 1];
const hexList = (list: string) => list.split(' ').map((hex) => `#${hex}`);

describe.each(Object.keys(prototype) as PaletteName[])('family colours for %s', (name) => {
  const palette = palettes[name];
  const expected = prototype[name];
  const empty = familyColors(palette, 0);
  const full = familyColors(palette, 1);

  it('matches the prototype food chips, which do not change with progress', () => {
    expect(empty.families.map((family) => family.chip)).toEqual(hexList(expected.chips));
    expect(full.families.map((family) => family.chip)).toEqual(hexList(expected.chips));
  });

  it('matches the prototype microbes on an empty day and at the goal', () => {
    expect(empty.families.map((family) => family.microbe)).toEqual(hexList(expected.emptyMicrobes));
    expect(empty.families.map((family) => family.microbeOutline)).toEqual(
      hexList(expected.emptyOutlines),
    );
    expect(full.families.map((family) => family.microbe)).toEqual(hexList(expected.fullMicrobes));
    expect(full.families.map((family) => family.microbeOutline)).toEqual(
      hexList(expected.fullOutlines),
    );
    expect(familyColor(palette, 11, 1)).toBe(hexList(expected.fullMicrobes)[3]);
  });

  it('matches the prototype colours for food that is not a plant', () => {
    const { chip, microbe, microbeOutline } = empty.nonPlant;
    expect([chip, microbe, microbeOutline]).toEqual(hexList(expected.nonPlant));
  });

  it('matches the prototype day discs in light mode', () => {
    expect(DAY_RATIOS.map((ratio) => dayDiscColors(palette, ratio, 'light').fill)).toEqual(
      hexList(expected.dayDiscs),
    );
  });

  it('keeps chip labels and day numbers readable in both schemes', () => {
    for (const family of [...full.families, full.nonPlant]) {
      expect(contrastRatio(family.onChip, family.chip)).toBeGreaterThanOrEqual(
        contrastMinimum.bodyText,
      );
    }
    for (const scheme of ['light', 'dark'] as const) {
      for (const ratio of DAY_RATIOS) {
        const disc = dayDiscColors(palette, ratio, scheme);
        expect(contrastRatio(disc.onFill, disc.fill)).toBeGreaterThanOrEqual(
          contrastMinimum.bodyText,
        );
      }
    }
  });
});
