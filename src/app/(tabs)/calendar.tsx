import DescriptionTab from '@/components/DescriptionTab';
import { FocusAnimatedView } from '@/components/FocusAnimatedView';
import HeaderTabs from '@/components/HeaderTabs';
import { CalendarList } from 'react-native-calendars';
import { StyleSheet, View } from 'react-native';
import { texts } from '@/database/texts';

export default function CalendarScreen() {
  return (
    <FocusAnimatedView style={styles.centered}>
      <View style={styles.container}>
        <HeaderTabs text={texts.en.calendar} />
        <DescriptionTab>
          <CalendarList
            pastScrollRange={1}
            futureScrollRange={24}
            scrollEnabled
            showScrollIndicator={false}
            hideExtraDays={true}
            theme={{
              selectedDayBackgroundColor: '#007AFF',
              todayTextColor: '#007AFF',
              arrowColor: '#007AFF',
              textDayFontWeight: '500',
              textMonthFontWeight: 'bold',
              textDayHeaderFontWeight: 'bold',
            }}
            style={styles.calendar}
          />
        </DescriptionTab>
      </View>
    </FocusAnimatedView>
  );
}

const styles = StyleSheet.create({
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    width: '100%',
  },
  calendar: {
    marginTop: 10,
    borderRadius: 10,
  },
});
