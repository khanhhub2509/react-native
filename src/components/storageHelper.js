import AsyncStorage from "@react-native-async-storage/async-storage";

export const storageService = {
    // 1. Create / updat: Lưu dữ liệu
    saveItem: async (key, value) => {
        try {
            const jsonValue = JSON.stringify(value)
            await AsyncStorage.setItem(key, jsonValue)
        } catch (e) {
            console.error('Lỗi khi lưu dữ liệu: ', e)
        }
    },
    // 2. Read: Đọc dữ liệu
    getItem: async (key) => {
        try {
            const jsonValue = await AsyncStorage.getItem(key)
            return jsonValue != null ? JSON.parse(jsonValue) : null
        } catch (e) {
            console.error('Lỗi khi đọc dữ liệu: ', e)
            return null
        }
    },
    // 3. Delete: Xóa dữ liệu
    removeItem: async (key) => {
        try {
            await AsyncStorage.removeItem(key)
        } catch (e) {
            console.error('Lỗi khi xóa dữ liệu: ', e)
        }
    },
    // 4. ClearAll: Xóa sạch toàn bộ bộ nhớ
    clearAll: async () => {
        try {
            await AsyncStorage.clear()
        } catch (e) {
            console.error('Lỗi khi làm sạch bộ nhớ: ', e)
        }
    },
    gegtItem: async (key) => storageService.getItem(key)
}
