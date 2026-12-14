import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SkeletonBox } from '../../../shared/components/SkeletonBox';
import { normalize, normalizeVertical } from '../../../shared/utils/responsive';
import { Radii, Spacing } from '../../../theme';
import { styles } from './HomeSkeleton.styles';

const AVATAR_TOP_SIZE = Math.max(44, normalize(44));
const DOCTOR_AVATAR_SIZE = normalize(56);

/**
 * Full-screen shape-matched Home skeleton mirroring the hero header,
 * Family Wellness bento grid, category chips strip, and Available Doctors cards.
 */
export function HomeSkeleton() {
  const safeAreaInsets = useSafeAreaInsets();

  const renderSmallBento = (key: string) => (
    <View key={key} style={styles.smallCard}>
      <SkeletonBox width="75%" height={normalizeVertical(14)} />
      <SkeletonBox
        width={normalize(42)}
        height={normalize(42)}
        borderRadius={normalize(Radii.default)}
      />
      <SkeletonBox
        width="100%"
        height={normalizeVertical(22)}
        borderRadius={normalize(Radii.sm)}
      />
    </View>
  );

  const renderDoctorCard = (key: string) => (
    <View key={key} style={styles.doctorCard}>
      <View style={styles.doctorHeader}>
        <SkeletonBox
          width={DOCTOR_AVATAR_SIZE}
          height={DOCTOR_AVATAR_SIZE}
          borderRadius={Radii.full}
        />
        <View style={styles.doctorLines}>
          <SkeletonBox width="82%" height={normalizeVertical(18)} />
          <SkeletonBox width="58%" height={normalizeVertical(14)} />
        </View>
      </View>
      <View style={styles.doctorMeta}>
        <SkeletonBox width="90%" height={normalizeVertical(14)} />
        <SkeletonBox width="65%" height={normalizeVertical(14)} />
      </View>
      <SkeletonBox
        width="100%"
        height={Math.max(44, normalizeVertical(44))}
        borderRadius={normalize(Radii.default)}
      />
    </View>
  );

  return (
    <ScrollView
      testID="home-skeleton"
      style={styles.container}
      contentContainerStyle={{
        paddingBottom: safeAreaInsets.bottom + normalizeVertical(104),
      }}
      showsVerticalScrollIndicator={false}
    >
      <View
        style={[
          styles.heroBlock,
          { paddingTop: safeAreaInsets.top + normalizeVertical(Spacing.lg) },
        ]}
      >
        <View style={styles.heroTopRow}>
          <View style={styles.heroGreetingGroup}>
            <SkeletonBox
              tone="hero"
              width="65%"
              height={normalizeVertical(26)}
            />
            <SkeletonBox
              tone="hero"
              width="80%"
              height={normalizeVertical(14)}
            />
          </View>
          <SkeletonBox
            tone="hero"
            width={AVATAR_TOP_SIZE}
            height={AVATAR_TOP_SIZE}
            borderRadius={Radii.full}
          />
        </View>

        <SkeletonBox
          tone="hero"
          width="100%"
          height={Math.max(44, normalizeVertical(48))}
          borderRadius={normalize(Radii.md)}
        />

        <View style={styles.heroCopyGroup}>
          <SkeletonBox
            tone="hero"
            width={normalize(112)}
            height={normalizeVertical(24)}
            borderRadius={Radii.full}
          />
          <SkeletonBox
            tone="hero"
            width="86%"
            height={normalizeVertical(30)}
          />
          <SkeletonBox
            tone="hero"
            width="74%"
            height={normalizeVertical(20)}
          />
          <SkeletonBox
            tone="hero"
            width={normalize(154)}
            height={Math.max(44, normalizeVertical(44))}
            borderRadius={normalize(Radii.md)}
          />
        </View>
      </View>

      <View style={styles.wellnessWrapper}>
        <View style={styles.wellnessHeaderCenter}>
          <SkeletonBox
            width={normalize(176)}
            height={normalizeVertical(32)}
            borderRadius={Radii.full}
          />
        </View>
        <View style={styles.bentoRow}>
          <View style={styles.tallCard}>
            <View style={styles.tallHeader}>
              <SkeletonBox width={normalize(82)} height={normalizeVertical(18)} />
              <SkeletonBox width={normalize(58)} height={normalizeVertical(14)} />
            </View>
            <SkeletonBox
              width={normalize(86)}
              height={normalize(86)}
              borderRadius={normalize(Radii.md)}
            />
            <SkeletonBox
              width="100%"
              height={normalizeVertical(38)}
              borderRadius={Radii.full}
            />
          </View>
          <View style={styles.rightGrid}>
            <View style={styles.gridRow}>
              {renderSmallBento('sk-b1')}
              {renderSmallBento('sk-b2')}
            </View>
            <View style={styles.gridRow}>
              {renderSmallBento('sk-b3')}
              {renderSmallBento('sk-b4')}
            </View>
          </View>
        </View>
      </View>

      <View style={styles.categoriesBand}>
        <SkeletonBox
          width={normalize(92)}
          height={Math.max(44, normalizeVertical(44))}
          borderRadius={Radii.full}
        />
        <SkeletonBox
          width={normalize(104)}
          height={Math.max(44, normalizeVertical(44))}
          borderRadius={Radii.full}
        />
        <SkeletonBox
          width={normalize(100)}
          height={Math.max(44, normalizeVertical(44))}
          borderRadius={Radii.full}
        />
      </View>

      <View style={styles.doctorsBand}>
        <SkeletonBox width={normalize(164)} height={normalizeVertical(24)} />
        <View style={styles.doctorsRow}>
          {renderDoctorCard('sk-doc-1')}
          {renderDoctorCard('sk-doc-2')}
        </View>
      </View>
    </ScrollView>
  );
}
