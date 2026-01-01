import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'expo-router';
import { userIncubatorService } from '@/services/userIncubatorService';
import { incubatorService } from '@/services/incubatorService';
import { UserIncubator, IncubatorDevice } from '@/services/api';

export default function HomeScreen() {
  const { isAuthenticated, isLoading, token, logout } = useAuth();
  const router = useRouter();
  const [devices, setDevices] = useState<IncubatorDevice[]>([]);
  const [userIncubators, setUserIncubators] = useState<UserIncubator[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace('/(auth)/login');
    }
  }, [isAuthenticated, isLoading, router]);

  const loadData = useCallback(async () => {
    if (!token) return;
    
    if (loading || refreshing) return;

    try {
      setLoading(true);
      
      const [devicesResponse, incubatorsResponse] = await Promise.all([
        incubatorService.getMyDevices(token),
        userIncubatorService.getMyIncubators(token),
      ]);
      
      if (devicesResponse.isSuccess && devicesResponse.data) {
        setDevices(devicesResponse.data);
      } else {
        setDevices([]);
        if (devicesResponse.message && !devicesResponse.message.includes('bulunamadı')) {
          console.error('Devices error:', devicesResponse.message);
        }
      }

      if (incubatorsResponse.isSuccess && incubatorsResponse.data) {
        setUserIncubators(incubatorsResponse.data);
      } else {
        setUserIncubators([]);
        if (incubatorsResponse.message && !incubatorsResponse.message.includes('bulunamadı')) {
          console.error('Incubators error:', incubatorsResponse.message);
        }
      }
    } catch (error) {
      console.error('Error loading data:', error);
      setDevices([]);
      setUserIncubators([]);
    } finally {
      setLoading(false);
    }
  }, [token, loading, refreshing]);

  useEffect(() => {
    if (isAuthenticated && token && !hasLoadedRef.current) {
      hasLoadedRef.current = true;
      loadData();
    }
  }, [isAuthenticated, token, loadData]);

  const handleRefresh = async () => {
    if (loading || refreshing) return;
    
    if (!token) return;

    try {
      setRefreshing(true);
      
      const [devicesResponse, incubatorsResponse] = await Promise.all([
        incubatorService.getMyDevices(token),
        userIncubatorService.getMyIncubators(token),
      ]);
      
      if (devicesResponse.isSuccess && devicesResponse.data) {
        setDevices(devicesResponse.data);
      } else {
        setDevices([]);
        if (devicesResponse.message && !devicesResponse.message.includes('bulunamadı')) {
          console.error('Devices error:', devicesResponse.message);
        }
      }

      if (incubatorsResponse.isSuccess && incubatorsResponse.data) {
        setUserIncubators(incubatorsResponse.data);
      } else {
        setUserIncubators([]);
        if (incubatorsResponse.message && !incubatorsResponse.message.includes('bulunamadı')) {
          console.error('Incubators error:', incubatorsResponse.message);
        }
      }
    } catch (error) {
      console.error('Error loading data:', error);
      setDevices([]);
      setUserIncubators([]);
    } finally {
      setRefreshing(false);
    }
  };

  const handleLogout = async () => {
    hasLoadedRef.current = false;
    await logout();
    router.replace('/(auth)/login');
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={styles.loadingText}>Yükleniyor...</Text>
      </View>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('tr-TR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Ana Menü</Text>
            <Text style={styles.headerSubtitle}>Kuluçka ve Cihaz Bilgileri</Text>
          </View>
          <View style={styles.headerButtons}>
            <TouchableOpacity
              style={styles.refreshButton}
              onPress={handleRefresh}
              disabled={refreshing || loading}
            >
              <Text style={styles.refreshButtonText}>
                {refreshing ? '🔄' : '↻'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.logoutButton}
              onPress={handleLogout}
            >
              <Text style={styles.logoutButtonText}>Çıkış</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {loading ? (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#667eea" />
            <Text style={styles.loadingText}>Bilgiler yükleniyor...</Text>
          </View>
        ) : (
          <>
            {/* Cihaz Bilgileri Bölümü */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionHeaderTitle}>📱 Cihaz Bilgileri</Text>
            </View>
            {devices.length === 0 ? (
              <View style={styles.warningContainer}>
                <Text style={styles.warningIcon}>⚠️</Text>
                <Text style={styles.warningTitle}>Cihaz Bulunamadı</Text>
                <Text style={styles.warningText}>
                  Henüz kayıtlı cihazınız bulunmamaktadır.
                  {'\n\n'}
                  Lütfen cihazınızı kaydedin.
                </Text>
              </View>
            ) : (
              devices.map((device, index) => (
                <View key={index} style={styles.card}>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Cihaz ID:</Text>
                    <Text style={styles.infoValue}>{device.deviceId}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Durum:</Text>
                    <Text
                      style={[
                        styles.infoValue,
                        device.incubatorStatus
                          ? styles.statusActive
                          : styles.statusInactive,
                      ]}
                    >
                      {device.incubatorStatus ? 'Aktif' : 'Pasif'}
                    </Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Son Güncelleme:</Text>
                    <Text style={styles.infoValue}>
                      {formatDate(device.timestamp)}
                    </Text>
                  </View>
                </View>
              ))
            )}

            {/* Kuluçka Bilgileri Bölümü */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionHeaderTitle}>🥚 Kuluçka Bilgileri</Text>
            </View>
            {userIncubators.length === 0 ? (
              <View style={styles.warningContainer}>
                <Text style={styles.warningIcon}>⚠️</Text>
                <Text style={styles.warningTitle}>Kuluçka Bilgisi Bulunamadı</Text>
                <Text style={styles.warningText}>
                  Henüz kayıtlı kuluçka bilginiz bulunmamaktadır.
                  {'\n\n'}
                  Lütfen kuluçka bilgilerinizi ekleyin.
                </Text>
              </View>
            ) : (
              userIncubators.map((incubator, index) => (
                <View key={index} style={styles.card}>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Yumurta Türü:</Text>
                    <Text style={styles.infoValue}>{incubator.eggName}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Cihaz ID:</Text>
                    <Text style={styles.infoValue}>{incubator.deviceId}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Başlangıç Tarihi:</Text>
                    <Text style={styles.infoValue}>
                      {formatDate(incubator.startDate)}
                    </Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Bitiş Tarihi:</Text>
                    <Text style={styles.infoValue}>
                      {formatDate(incubator.endDate)}
                    </Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Toplam Gün:</Text>
                    <Text style={styles.infoValue}>
                      {incubator.totalDays} gün
                    </Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Kalan Gün:</Text>
                    <Text
                      style={[
                        styles.infoValue,
                        incubator.remainingDays <= 3
                          ? styles.remainingDaysWarning
                          : null,
                      ]}
                    >
                      {incubator.remainingDays} gün
                    </Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Durum:</Text>
                    <Text
                      style={[
                        styles.infoValue,
                        incubator.isActive
                          ? styles.statusActive
                          : styles.statusInactive,
                      ]}
                    >
                      {incubator.isActive ? 'Aktif' : 'Pasif'}
                    </Text>
                  </View>

                  {/* Anlık Sıcaklık ve Nem Bilgileri */}
                  <View style={styles.instantaneousContainer}>
                    <View style={styles.instantaneousBox}>
                      <Text style={styles.instantaneousLabel}>🌡️ Anlık Sıcaklık</Text>
                      <Text style={styles.instantaneousValue}>
                        {incubator.instantaneous_temperature}°C
                      </Text>
                    </View>
                    <View style={styles.instantaneousBox}>
                      <Text style={styles.instantaneousLabel}>💧 Anlık Nem</Text>
                      <Text style={styles.instantaneousValue}>
                        %{incubator.instantaneous_humidity}
                      </Text>
                    </View>
                  </View>

                  {/* Hedef Sıcaklık ve Nem Bilgileri */}
                  <View style={styles.sectionDivider} />
                  <Text style={styles.sectionSubtitle}>Hedef Değerler</Text>
                  <View style={styles.tempHumidityContainer}>
                    <View style={styles.tempHumidityBox}>
                      <Text style={styles.tempHumidityLabel}>Normal Sıcaklık</Text>
                      <Text style={styles.tempHumidityValue}>
                        {incubator.normalTemperature}°C
                      </Text>
                    </View>
                    <View style={styles.tempHumidityBox}>
                      <Text style={styles.tempHumidityLabel}>Çıkış Sıcaklığı</Text>
                      <Text style={styles.tempHumidityValue}>
                        {incubator.emergenceTemperature}°C
                      </Text>
                    </View>
                  </View>
                  <View style={styles.tempHumidityContainer}>
                    <View style={styles.tempHumidityBox}>
                      <Text style={styles.tempHumidityLabel}>Normal Nem</Text>
                      <Text style={styles.tempHumidityValue}>
                        %{incubator.normalHumidity}
                      </Text>
                    </View>
                    <View style={styles.tempHumidityBox}>
                      <Text style={styles.tempHumidityLabel}>Çıkış Nem</Text>
                      <Text style={styles.tempHumidityValue}>
                        %{incubator.emergenceHumidity}
                      </Text>
                    </View>
                  </View>
                </View>
              ))
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#667eea',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  refreshButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  refreshButtonText: {
    fontSize: 24,
    color: '#fff',
  },
  logoutButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 400,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  sectionHeader: {
    marginTop: 20,
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: '#667eea',
  },
  sectionHeaderTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  warningContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  warningIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  warningTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  warningText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    textAlign: 'right',
  },
  statusActive: {
    color: '#4caf50',
  },
  statusInactive: {
    color: '#f44336',
  },
  remainingDaysWarning: {
    color: '#ff9800',
    fontWeight: 'bold',
  },
  tempHumidityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 12,
  },
  tempHumidityBox: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  tempHumidityLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  tempHumidityValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#667eea',
  },
  instantaneousContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 12,
    gap: 12,
  },
  instantaneousBox: {
    flex: 1,
    backgroundColor: '#667eea',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  instantaneousLabel: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 8,
    fontWeight: '600',
  },
  instantaneousValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  sectionDivider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 16,
  },
  sectionSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 12,
  },
});
