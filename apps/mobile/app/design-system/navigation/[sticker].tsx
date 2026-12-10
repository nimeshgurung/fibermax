import { StickerDetailScreen } from '@/features/design-preview';
import { useLocalSearchParams } from 'expo-router';

export default function StickerDetailRoute() {
  const { sticker } = useLocalSearchParams<{ sticker: string }>();
  return <StickerDetailScreen stickerId={sticker} />;
}
