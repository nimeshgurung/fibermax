import { spring } from '@fibermax/design-system';
import { SharedTransition, ZoomIn } from 'react-native-reanimated';

export const sharedElementTransition = SharedTransition.springify()
  .stiffness(spring.snappy.stiffness)
  .damping(spring.snappy.damping)
  .mass(spring.snappy.mass);

export const overlayExpandFromTop = ZoomIn.springify()
  .stiffness(spring.sheetOpen.stiffness)
  .damping(spring.sheetOpen.damping)
  .mass(spring.sheetOpen.mass);
