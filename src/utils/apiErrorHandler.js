export function getApiErrorMessage(error) {
  if (error?.code === 'ECONNABORTED' || /timeout/i.test(error?.message ?? '')) {
    return 'Máy chủ phản hồi quá lâu. Vui lòng thử lại.';
  }

  if (!error?.response) {
    return 'Không thể kết nối máy chủ. Kiểm tra Wi-Fi, địa chỉ LAN, Windows Firewall và Spring Boot.';
  }

  const message = typeof error.response.data === 'string'
    ? error.response.data
    : error.response.data?.message;

  switch (error.response.status) {
    case 400:
      return message || 'Dữ liệu gửi lên không hợp lệ.';
    case 401:
      return message || 'Email hoặc mật khẩu không đúng.';
    case 403:
      return 'Bạn không có quyền thực hiện thao tác này.';
    case 404:
      return 'Không tìm thấy dữ liệu hoặc API yêu cầu.';
    case 422:
      return message || 'Dữ liệu không hợp lệ.';
    default:
      return error.response.status >= 500
        ? 'Máy chủ đang gặp sự cố. Vui lòng thử lại sau.'
        : message || `Yêu cầu thất bại (HTTP ${error.response.status}).`;
  }
}
