import { spring } from '@fibermax/design-system';
import { SharedTransition } from 'react-native-reanimated';

export const sharedElementTransition = SharedTransition.springify()
  .stiffness(spring.snappy.stiffness)
  .damping(spring.snappy.damping)
  .mass(spring.snappy.mass);
