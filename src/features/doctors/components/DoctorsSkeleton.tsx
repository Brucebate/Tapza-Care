import { View } from 'react-native';
import { SkeletonBox } from '../../../shared/components/SkeletonBox';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Radii } from '../../../theme';
import { styles } from './DoctorsSkeleton.styles';

const AVATAR_SIZE = normalize(56);

/**
 * Shape-matched skeleton list mirroring `DoctorsScreen` specialist cards.
 */
export function DoctorsSkeleton() {
  return (
    <View testID="doctors-skeleton" style={styles.list}>
      {[1, 2, 3].map(index => (
        <View key={index} style={styles.card}>
          <View style={styles.header}>
            <SkeletonBox
              width={AVATAR_SIZE}
              height={AVATAR_SIZE}
              borderRadius={Radii.full}
            />
            <View style={styles.identity}>
              <SkeletonBox width="70%" height={normalizeVertical(18)} />
              <SkeletonBox width="52%" height={normalizeVertical(14)} />
              <SkeletonBox width="64%" height={normalizeVertical(14)} />
            </View>
            <SkeletonBox
              width={normalize(64)}
              height={normalizeVertical(22)}
              borderRadius={Radii.full}
            />
          </View>
          <View style={styles.metaBlock}>
            <SkeletonBox width="75%" height={normalizeVertical(14)} />
            <SkeletonBox width="45%" height={normalizeVertical(14)} />
          </View>
          <SkeletonBox
            width="100%"
            height={Math.max(44, normalizeVertical(44))}
            borderRadius={normalize(Radii.default)}
          />
        </View>
      ))}
    </View>
  );
}
