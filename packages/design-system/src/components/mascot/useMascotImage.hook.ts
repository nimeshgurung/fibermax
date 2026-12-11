import { Skia } from '@shopify/react-native-skia';
import type { SkImage } from '@shopify/react-native-skia';
import { useEffect, useState } from 'react';
import { Image } from 'react-native';
import type { ImageSourcePropType } from 'react-native';

const decoded = new Map<ImageSourcePropType, SkImage>();
const pending = new Map<ImageSourcePropType, Promise<SkImage | null>>();

function decode(source: ImageSourcePropType): Promise<SkImage | null> {
  const known = pending.get(source);
  if (known) return known;
  const asset = Image.resolveAssetSource(source);
  if (!asset) return Promise.resolve(null);
  const next = Skia.Data.fromURI(asset.uri).then((data) => {
    const image = Skia.Image.MakeImageFromEncoded(data);
    if (image) decoded.set(source, image);
    return image;
  });
  pending.set(source, next);
  return next;
}

export function preloadMascotArt(sources: readonly ImageSourcePropType[]) {
  for (const source of sources) void decode(source);
}

export async function loadMascotArt(sources: readonly ImageSourcePropType[]): Promise<void> {
  await Promise.all(sources.map((source) => decode(source)));
}

export function useMascotImage(source: ImageSourcePropType): SkImage | null {
  const [latest, setLatest] = useState<SkImage | null>(null);
  useEffect(() => {
    let live = true;
    void decode(source).then((image) => {
      if (live && image) setLatest(image);
    });
    return () => {
      live = false;
    };
  }, [source]);
  return decoded.get(source) ?? latest;
}
