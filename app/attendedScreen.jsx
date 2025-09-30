import { Text, View, StyleSheet, FlatList, Pressable, Button, Modal } from "react-native";
import { useEffect, useState } from "react";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const AttendanceManager = () => {
    const insets = useSafeAreaInsets(); // Use this hook instead
    const [attendees, setAttendees] = useState([]);
    const [showScanner, setShowScanner] = useState(false);
    const [scanned, setScanned] = useState(false);
    const [permission, requestPermission] = useCameraPermissions();

    useEffect(() => {
        if (showScanner && !permission?.granted) {
            requestPermission();
        }
    }, [showScanner, permission]);

    const handleBarcodeScanned = ({ data }) => {
        setScanned(true);
        try {
            const parsed = JSON.parse(data);
            setAttendees((prev) => {
                const exists = prev.some(a => a.id === parsed.id);
                if (!exists) {
                    return [...prev, {
                        id: parsed.id,
                        name: parsed.fullName,
                        event: parsed.eventName,
                        status: "Pending"
                    }];
                }
                return prev;
            });
            setShowScanner(false);
            setScanned(false);
        } catch (error) {
            console.error("Invalid QR code", error);
        }
    };

    const markAttended = (id) => {
        setAttendees((prev) =>
            prev.map((a) => (a.id === id ? { ...a, status: "Attended" } : a))
        );
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <FlatList
                data={attendees}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.name}>Name: {item.name}</Text>
                        <Text style={styles.name}>Event: {item.event}</Text>
                        <Text style={styles.status}>Status: {item.status}</Text>
                        <Button
                            title="Mark Attended"
                            onPress={() => markAttended(item.id)}
                            disabled={item.status === "Attended"}
                        />
                    </View>
                )}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={{
                    padding: 16,
                }}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No attendees yet</Text>
                    </View>
                }
            />

            <View style={[styles.buttonContainer, { bottom: insets.bottom }]}>
                <Pressable
                    style={styles.button}
                    onPress={() => setShowScanner(true)}
                >
                    <Text style={styles.buttonText}>Scan QR code to add users</Text>
                </Pressable>
            </View>

            <Modal
                visible={showScanner}
                animationType="slide"
                onRequestClose={() => setShowScanner(false)}
            >
                <View style={styles.scannerContainer}>
                    {permission?.granted ? (
                        <CameraView
                            style={styles.camera}
                            facing="back"
                            onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
                        />
                    ) : (
                        <View style={styles.centered}>
                            <Text>Camera permission required</Text>
                            <Button title="Grant Permission" onPress={requestPermission} />
                        </View>
                    )}
                    <Pressable
                        style={[styles.button, { position: 'absolute', bottom: insets.bottom + 50 }]}
                        onPress={() => setShowScanner(false)}
                    >
                        <Text style={styles.buttonText}>Close Scanner</Text>
                    </Pressable>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    buttonContainer: {
        position: 'absolute',
        left: 0,
        right: 0,
        backgroundColor: '#f5f5f5',
    },
    scannerContainer: {
        flex: 1,
        backgroundColor: 'black',
    },
    camera: {
        flex: 1,
    },
    item: {
        padding: 16,
        marginVertical: 8,
        backgroundColor: "white",
        borderRadius: 8,
    },
    name: {
        marginBottom: 10,
        fontSize: 16,
        fontWeight: "bold",
    },
    status: {
        marginBottom: 10,
        fontSize: 14,
        color: "gray",
    },
    button: {
        backgroundColor: "black",
        padding: 16,
        alignItems: "center",
        margin: 16,
        borderRadius: 8,
    },
    buttonText: {
        color: "white",
        fontWeight: "bold",
    },
    centered: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: 'white',
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 50,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#666',
        marginBottom: 8,
    },
});

export default AttendanceManager;