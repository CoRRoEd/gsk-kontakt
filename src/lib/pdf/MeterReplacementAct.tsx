import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image, Font } from '@react-pdf/renderer';

// Формируем базовый URL (для локальной разработки это http://localhost:3000)
const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

// Регистрируем ЛОКАЛЬНЫЕ шрифты из папки public/fonts
Font.register({
  family: 'Roboto',
  fonts: [
    { src: `${baseUrl}/fonts/Roboto-Regular.ttf` }, // Обычный
    { src: `${baseUrl}/fonts/Roboto-Bold.ttf`, fontWeight: 'bold' } // Жирный
  ]
});

const styles = StyleSheet.create({
  // Применяем наш шрифт ко всей странице
  page: { padding: 40, fontFamily: 'Roboto', fontSize: 11, lineHeight: 1.5 },
  header: { fontSize: 14, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, textTransform: 'uppercase' },
  row: { flexDirection: 'row', marginBottom: 6 },
  label: { width: 180, fontWeight: 'bold' },
  value: { flex: 1, borderBottom: '1px solid #000', paddingBottom: 2 },
  sectionTitle: { fontSize: 12, fontWeight: 'bold', marginTop: 15, marginBottom: 10, backgroundColor: '#f0f0f0', padding: 4 },
  footer: { marginTop: 40, flexDirection: 'row', justifyContent: 'space-between' },
  photoSection: { marginTop: 30, flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  photoContainer: { width: '48%', height: 150, border: '1px solid #ccc', padding: 5, alignItems: 'center' },
  photo: { width: '100%', height: '100%', objectFit: 'contain' },
  photoLabel: { fontSize: 9, textAlign: 'center', marginTop: 5, color: '#666' },
  // Блок для подписи председателя
  chairmanSignature: { alignItems: 'flex-end', marginBottom: 20 }
});

interface MeterActProps {
  actNumber: string;
  date: string;
  organization: string;
  address: string;
  garageInfo: string;
  oldMeter: {
    type: string;
    serial: string;
    readingT1: string;
    readingT2?: string;
  };
  newMeter: {
    type: string;
    serial: string;
    readingT1: string;
    readingT2?: string;
  };
  performerName: string;
  oldPhotoBase64?: string;
  newPhotoBase64?: string;
}

export default function MeterReplacementAct({
  actNumber, date, organization, address, garageInfo,
  oldMeter, newMeter, performerName, oldPhotoBase64, newPhotoBase64
}: MeterActProps) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        {/* Блок рукописного утверждения (для Председателя) */}
        <View style={styles.chairmanSignature}>
          <Text>Утверждаю:</Text>
          <Text>Председатель ГСК _______________</Text>
          <Text style={{ fontSize: 9, color: '#666', marginTop: 2 }}>"___" ____________ 20__ г.</Text>
        </View>

        {/* Шапка */}
        <Text style={styles.header}>Акт замены электрического счетчика № {actNumber}</Text>
        
        <View style={styles.row}>
          <Text style={styles.label}>г. Северодвинск</Text>
          <Text style={{ flex: 1, textAlign: 'right' }}>"{date}"</Text>
        </View>

        <View style={{ marginTop: 10, marginBottom: 20 }}>
          <View style={styles.row}>
            <Text style={styles.label}>Организация-заказчик:</Text>
            <Text style={styles.value}>{organization}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Адрес организации:</Text>
            <Text style={styles.value}>{address}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Место замены (гараж):</Text>
            <Text style={styles.value}>{garageInfo}</Text>
          </View>
        </View>

        {/* Старый счетчик */}
        <Text style={styles.sectionTitle}>Заменяемый счетчик</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Тип:</Text>
          <Text style={styles.value}>{oldMeter.type}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Заводской номер:</Text>
          <Text style={styles.value}>{oldMeter.serial}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Год выпуска:</Text>
          <Text style={styles.value}>—</Text> 
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Показания (T1):</Text>
          <Text style={styles.value}>{oldMeter.readingT1}</Text>
        </View>
        {oldMeter.readingT2 && (
          <View style={styles.row}>
            <Text style={styles.label}>Показания (T2):</Text>
            <Text style={styles.value}>{oldMeter.readingT2}</Text>
          </View>
        )}

        {/* Новый счетчик */}
        <Text style={styles.sectionTitle}>Устанавливаемый счетчик</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Тип:</Text>
          <Text style={styles.value}>{newMeter.type}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Заводской номер:</Text>
          <Text style={styles.value}>{newMeter.serial}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Год выпуска:</Text>
          <Text style={styles.value}>—</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Показания (T1):</Text>
          <Text style={styles.value}>{newMeter.readingT1}</Text>
        </View>
        {newMeter.readingT2 && (
          <View style={styles.row}>
            <Text style={styles.label}>Показания (T2):</Text>
            <Text style={styles.value}>{newMeter.readingT2}</Text>
          </View>
        )}

        <View style={{ marginTop: 20 }}>
          <Text>Работы выполнены согласно условиям договора. Опломбировка произведена.</Text>
        </View>

        {/* Подписи */}
        <View style={styles.footer}>
          <View>
            <Text>Лицо, проводившее замену:</Text>
            <Text style={{ marginTop: 15 }}>Специалист _________________ / {performerName} /</Text>
          </View>
        </View>

        {/* Фотоотчет (если есть) */}
        {(oldPhotoBase64 || newPhotoBase64) && (
          <View style={styles.photoSection} wrap={false}>
            {oldPhotoBase64 && (
              <View style={styles.photoContainer}>
                <Image style={styles.photo} src={oldPhotoBase64} />
                <Text style={styles.photoLabel}>Фото старого ПУ</Text>
              </View>
            )}
            {newPhotoBase64 && (
              <View style={styles.photoContainer}>
                <Image style={styles.photo} src={newPhotoBase64} />
                <Text style={styles.photoLabel}>Фото нового ПУ</Text>
              </View>
            )}
          </View>
        )}

      </Page>
    </Document>
  );
}